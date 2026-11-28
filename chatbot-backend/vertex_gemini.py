"""
Chat completion via Vertex AI, with the caller falling back to the Gemini
Developer API (google.generativeai + GOOGLE_API_KEY) on any failure.

Mirrors the auth/request pattern already proven in the veranoprado project's
app/gemini_chat.py - service-account OAuth token, raw REST call to Vertex's
:generateContent endpoint. Kept deliberately simpler here: no tool/function
calling, no image handling - this bot only does knowledge-base-grounded
text chat.
"""
import base64
import json
import logging
from typing import Any, Dict, List, Optional, Tuple

import requests

from config import get_settings

logger = logging.getLogger(__name__)

DEFAULT_TIMEOUT = 30
# 2.5+ series models spend output budget on internal "thinking" before the
# visible answer, billed against maxOutputTokens - a ceiling sized only for
# the visible reply can cut the response off with zero text (learned the
# hard way in veranoprado's Vertex integration).
MAX_OUTPUT_TOKENS = 8192


# Vertex's shared ("dynamic") quota answers 429 RESOURCE_EXHAUSTED in short
# bursts that clear within seconds. Retry those (and transient 5xx) before
# giving up, so a burst doesn't drop the caller onto the API-key fallback.
RETRY_STATUSES = {429, 500, 502, 503, 504}
RETRY_DELAYS = (1.5, 3.0, 6.0)


def _post_with_retry(url: str, headers: Dict[str, str], body: Dict[str, Any], timeout: int,
                     label: str) -> requests.Response:
    import time
    resp = requests.post(url, headers=headers, json=body, timeout=timeout)
    for delay in RETRY_DELAYS:
        if resp.status_code not in RETRY_STATUSES:
            break
        logger.warning(f"[vertex] {label} HTTP {resp.status_code}, retrying in {delay}s")
        time.sleep(delay)
        resp = requests.post(url, headers=headers, json=body, timeout=timeout)
    return resp


def is_configured() -> bool:
    return bool(get_settings().GOOGLE_VERTEX_CREDENTIALS_B64)


def _access_token() -> Tuple[Optional[str], Optional[str]]:
    """Bearer token + project id from the service account."""
    settings = get_settings()
    if not settings.GOOGLE_VERTEX_CREDENTIALS_B64:
        return None, None
    try:
        from google.oauth2 import service_account
        from google.auth.transport.requests import Request as GoogleAuthRequest

        info = json.loads(base64.b64decode(settings.GOOGLE_VERTEX_CREDENTIALS_B64))
        creds = service_account.Credentials.from_service_account_info(
            info, scopes=["https://www.googleapis.com/auth/cloud-platform"]
        )
        creds.refresh(GoogleAuthRequest())
        return creds.token, settings.VERTEX_PROJECT_ID or info.get("project_id")
    except Exception as exc:
        logger.warning(f"[vertex] could not obtain credentials: {exc}")
        return None, None


def _endpoint(model: str, project_id: str) -> str:
    settings = get_settings()
    location = settings.VERTEX_LOCATION or "global"
    host = (
        "aiplatform.googleapis.com"
        if location == "global"
        else f"{location}-aiplatform.googleapis.com"
    )
    return (
        f"https://{host}/v1/projects/{project_id}/locations/{location}"
        f"/publishers/google/models/{model}:generateContent"
    )


def _to_contents(history: List[Dict[str, str]]) -> List[Dict[str, Any]]:
    """Turn our simple [{role, content}] history into Vertex `contents`."""
    contents = []
    for msg in history:
        role = "model" if msg["role"] in ("assistant", "model") else "user"
        contents.append({"role": role, "parts": [{"text": msg["content"]}]})
    return contents


def generate(model: str, history: List[Dict[str, str]], user_message: str) -> Optional[str]:
    """Run one turn via Vertex. Returns the text reply, or None on any
    failure - the caller is expected to fall back to the Gemini Developer
    API in that case."""
    token, project_id = _access_token()
    if not token or not project_id:
        return None

    contents = _to_contents(history) + [{"role": "user", "parts": [{"text": user_message}]}]
    url = _endpoint(model, project_id)
    headers = {"Content-Type": "application/json", "Authorization": f"Bearer {token}"}
    body = {
        "contents": contents,
        "generationConfig": {"maxOutputTokens": MAX_OUTPUT_TOKENS, "temperature": 0.7},
    }

    try:
        resp = _post_with_retry(url, headers, body, DEFAULT_TIMEOUT, "chat")
        if not resp.ok:
            logger.warning(f"[vertex] HTTP {resp.status_code}: {resp.text[:300]}")
            return None
        data = resp.json()
        candidates = data.get("candidates") or []
        if not candidates:
            return None
        parts = (candidates[0].get("content") or {}).get("parts") or []
        text = "".join(p["text"] for p in parts if p.get("text"))
        return text or None
    except Exception as exc:
        logger.warning(f"[vertex] request failed: {exc}")
        return None


def generate_with_tool(model: str, history: List[Dict[str, str]], user_message: str,
                       function_declarations: List[Dict[str, Any]], run_tool) -> Optional[str]:
    """Like generate(), but lets the model call one function (e.g. saving a
    lead). run_tool(name, args) -> dict is executed for each call and its result
    is sent back so the model can write the final reply. None on failure."""
    token, project_id = _access_token()
    if not token or not project_id:
        return None
    url = _endpoint(model, project_id)
    headers = {"Content-Type": "application/json", "Authorization": f"Bearer {token}"}
    contents = _to_contents(history) + [{"role": "user", "parts": [{"text": user_message}]}]
    tools = [{"functionDeclarations": function_declarations}]
    try:
        for _ in range(3):
            body = {
                "contents": contents,
                "tools": tools,
                "generationConfig": {"maxOutputTokens": MAX_OUTPUT_TOKENS, "temperature": 0.7},
            }
            resp = _post_with_retry(url, headers, body, DEFAULT_TIMEOUT, "chat+tool")
            if not resp.ok:
                logger.warning(f"[vertex] HTTP {resp.status_code}: {resp.text[:300]}")
                return None
            candidates = resp.json().get("candidates") or []
            if not candidates:
                return None
            content = candidates[0].get("content") or {}
            parts = content.get("parts") or []
            calls = [p["functionCall"] for p in parts if p.get("functionCall")]
            if not calls:
                text = "".join(p["text"] for p in parts if p.get("text"))
                return text or None
            contents.append({"role": "model", "parts": parts})
            responses = []
            for call in calls:
                result = run_tool(call.get("name"), call.get("args") or {})
                responses.append({"functionResponse": {"name": call.get("name"), "response": result}})
            contents.append({"role": "user", "parts": responses})
        return None
    except Exception as exc:
        logger.warning(f"[vertex] chat+tool request failed: {exc}")
        return None


# ---------------------------------------------------------------------------
# Single-shot helpers for the non-chat calls (query translation, question
# generation, vacancy matching, query embeddings). Same service-account auth
# as generate(); each returns None on any failure so callers can fall back to
# the Gemini Developer API key path.
# ---------------------------------------------------------------------------

# Embedding models are served from regional endpoints, not "global".
EMBED_LOCATION = "us-central1"
EMBED_MODEL = "gemini-embedding-001"


def generate_text(prompt: str, model: Optional[str] = None, timeout: int = DEFAULT_TIMEOUT,
                  temperature: float = 0.4) -> Optional[str]:
    """One-turn text generation via Vertex. Thinking is switched off for these
    short utility prompts so they stay fast and cheap."""
    token, project_id = _access_token()
    if not token or not project_id:
        return None
    model = model or "gemini-2.5-flash"
    body = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {
            "maxOutputTokens": MAX_OUTPUT_TOKENS,
            "temperature": temperature,
            "thinkingConfig": {"thinkingBudget": 0},
        },
    }
    try:
        resp = _post_with_retry(
            _endpoint(model, project_id),
            {"Content-Type": "application/json", "Authorization": f"Bearer {token}"},
            body,
            timeout,
            "generate_text",
        )
        if not resp.ok:
            logger.warning(f"[vertex] generate_text HTTP {resp.status_code}: {resp.text[:300]}")
            return None
        candidates = resp.json().get("candidates") or []
        if not candidates:
            return None
        parts = (candidates[0].get("content") or {}).get("parts") or []
        text = "".join(p["text"] for p in parts if p.get("text")).strip()
        return text or None
    except Exception as exc:
        logger.warning(f"[vertex] generate_text failed: {exc}")
        return None


def research(prompt: str, model: Optional[str] = None, timeout: int = 45) -> Optional[str]:
    """One-turn generation with Google Search grounding and URL reading turned
    on, used to learn what a visitor's own product is from a link or a name.
    Falls back to search grounding alone if the URL-reading tool is refused."""
    token, project_id = _access_token()
    if not token or not project_id:
        return None
    model = model or "gemini-2.5-flash"
    headers = {"Content-Type": "application/json", "Authorization": f"Bearer {token}"}
    for tools in ([{"googleSearch": {}}, {"urlContext": {}}], [{"googleSearch": {}}]):
        body = {
            "contents": [{"role": "user", "parts": [{"text": prompt}]}],
            "tools": tools,
            "generationConfig": {"maxOutputTokens": MAX_OUTPUT_TOKENS, "temperature": 0.2},
        }
        try:
            resp = _post_with_retry(_endpoint(model, project_id), headers, body, timeout, "research")
        except Exception as exc:
            logger.warning(f"[vertex] research failed: {exc}")
            return None
        if resp.status_code == 400 and len(tools) > 1:
            logger.warning(f"[vertex] research: urlContext refused, retrying with search only: {resp.text[:200]}")
            continue
        if not resp.ok:
            logger.warning(f"[vertex] research HTTP {resp.status_code}: {resp.text[:300]}")
            return None
        candidates = resp.json().get("candidates") or []
        if not candidates:
            return None
        parts = (candidates[0].get("content") or {}).get("parts") or []
        text = "".join(p["text"] for p in parts if p.get("text")).strip()
        return text or None
    return None


def embed(text: str, dimensions: int = 768) -> Optional[List[float]]:
    """Query embedding via Vertex with the same model and dimensionality used
    to build the knowledge base (gemini-embedding-001, 768), so vectors stay
    comparable with the stored ones."""
    token, project_id = _access_token()
    if not token or not project_id:
        return None
    url = (
        f"https://{EMBED_LOCATION}-aiplatform.googleapis.com/v1/projects/{project_id}"
        f"/locations/{EMBED_LOCATION}/publishers/google/models/{EMBED_MODEL}:predict"
    )
    body = {"instances": [{"content": text}], "parameters": {"outputDimensionality": dimensions}}
    try:
        resp = _post_with_retry(
            url,
            {"Content-Type": "application/json", "Authorization": f"Bearer {token}"},
            body,
            DEFAULT_TIMEOUT,
            "embed",
        )
        if not resp.ok:
            logger.warning(f"[vertex] embed HTTP {resp.status_code}: {resp.text[:300]}")
            return None
        predictions = resp.json().get("predictions") or []
        values = ((predictions[0] if predictions else {}).get("embeddings") or {}).get("values")
        return values or None
    except Exception as exc:
        logger.warning(f"[vertex] embed failed: {exc}")
        return None


def text_or_fallback(prompt: str, timeout: int = DEFAULT_TIMEOUT) -> str:
    """Vertex first when configured, else the Gemini API key path. Raises if
    both fail, like the direct genai call it replaces."""
    if is_configured():
        text = generate_text(prompt, timeout=timeout)
        if text:
            return text
        logger.warning("⚠️  Vertex utility call failed - falling back to Gemini API key")
    import google.generativeai as genai
    model = genai.GenerativeModel('gemini-flash-latest')
    resp = model.generate_content(prompt, request_options={'timeout': timeout})
    return (resp.text or '').strip()
