'use client'

import Link from 'next/link'
import { myproductExperience } from '@/data/experiences/myproduct'
import { professormadridExperience } from '@/data/experiences/professormadrid'
import ProfessorMadridLinks from '@/components/ProfessorMadridLinks'
import IntegrationsHub from '@/components/IntegrationsHub'
import PrirodaShowcase from '@/components/PrirodaShowcase'
import ScreenshotCarousel from '@/components/ScreenshotCarousel'
import { freelanceExperience } from '@/data/experiences/freelance'
import { b2cboostExperience } from '@/data/experiences/b2cboosta'
import { b2bsaasTakeoffExperience } from '@/data/experiences/b2bsaastakeoff'
import { erpsystemExperience } from '@/data/experiences/erpsystem'
import { businessconsultingExperience } from '@/data/experiences/businessconsulting'
import { roboticspmExperience } from '@/data/experiences/roboticspm'
import { leadPoExperience } from '@/data/experiences/lead_po'
import { planhatExperience } from '@/data/experiences/planhat'
import { glitchText, partialGlitchText, rangeGlitchText } from '@/lib/glitchEffect'
import { useState, useEffect } from 'react'
import { FiChevronDown, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const experiences: { [key: string]: any } = {
  myproduct: myproductExperience,
  professormadrid: professormadridExperience,
  freelance: freelanceExperience,
  b2cboosta: b2cboostExperience,
  b2bsaastakeoff: b2bsaasTakeoffExperience,
  lead_ba: erpsystemExperience,
  consultant: businessconsultingExperience,
  roboticspm: roboticspmExperience,
  lead_po: leadPoExperience,
  planhat: planhatExperience,
}

export default function ExperiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const [slug, setSlug] = useState<string>('')
  const [displayTexts, setDisplayTexts] = useState<string[]>([
    'Solo Founder',
    "I've been solely building my own product",
    'My goal is to get 5% of the market until the end of 2026',
    'priroda.tech'
  ])
  const [freelanceDisplayTexts, setFreelanceDisplayTexts] = useState<{ [key: string]: string }>({
    title: 'Freelance Product Builder',
    'title-part': 'Product Builder',
    'project-0': 'Procurement Audit & Optimization',
    'project-1': 'Tax Advisory CRM',
    'project-2': 'Sports League Management App',
    'project-3': 'Casino Metrics',
    'project-4': 'Deposit Flow Redesign',
    'project-5': 'SignalSpot.io: Sales Intelligence Platform',
    'project-6': 'Commissions Module',
    'project-7': 'Character-Consistent Content Pipeline',
  })

  const [roboticspmGlitchTexts, setRoboticspmGlitchTexts] = useState<{ [key: string]: string }>({
    'micro-fulfillment-centers': 'micro-fulfillment centers',
    'onboarding-retailers': 'onboarding of new grocery retailers.',
    'rollout-time': 'New product rollout time reduced from weeks to days',
  })

  const [freelanceWordGlitch, setFreelanceWordGlitch] = useState<string>('Freelance')

  const projectPrefixes: { [key: string]: string } = {
    'project-0': 'Ukraine\'s Biggest State-Owned Bank: ',
    'project-1': 'Blackthorn Vision: ',
    'project-2': 'ScrumLaunch: ',
    'project-3': '',
    'project-4': 'Kingmaker: ',
    'project-5': '',
    'project-6': 'Tribute Technologies: E-commerce ',
    'project-7': '',
  }
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(new Set())
  const [copiedProjectId, setCopiedProjectId] = useState<string | null>(null)
  const [carouselIndices, setCarouselIndices] = useState<{ [key: string]: number }>({})
  const [touchStart, setTouchStart] = useState<{ [key: string]: number }>({})
  const [zoomedImage, setZoomedImage] = useState<{ projectIdx: number; imageIdx: number } | null>(null)

  const handleTouchStart = (projectId: string, e: React.TouchEvent) => {
    setTouchStart(prev => ({ ...prev, [`project-${projectId}`]: e.touches[0].clientX }))
  }

  const handleTouchEnd = (projectId: string, totalImages: number, e: React.TouchEvent) => {
    const touchEnd = e.changedTouches[0].clientX
    const touchStartX = touchStart[`project-${projectId}`] || 0
    const diff = touchStartX - touchEnd

    if (Math.abs(diff) > 50) {
      const currentIndex = carouselIndices[`project-${projectId}`] || 0
      if (diff > 0) {
        setCarouselIndices(prev => ({
          ...prev,
          [`project-${projectId}`]: (currentIndex + 1) % totalImages
        }))
      } else {
        setCarouselIndices(prev => ({
          ...prev,
          [`project-${projectId}`]: (currentIndex - 1 + totalImages) % totalImages
        }))
      }
    }
  }

  useEffect(() => {
    params.then(({ slug }) => setSlug(slug))
  }, [params])

  useEffect(() => {
    const handleKeyboard = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedImage(null)
      }
      if (zoomedImage !== null && experience.projects) {
        if (e.key === 'ArrowLeft') {
          const project = experience.projects[zoomedImage.projectIdx]
          if (project.images && project.images.length > 1) {
            const newIndex = (zoomedImage.imageIdx - 1 + project.images.length) % project.images.length
            setZoomedImage({ ...zoomedImage, imageIdx: newIndex })
          }
        }
        if (e.key === 'ArrowRight') {
          const project = experience.projects[zoomedImage.projectIdx]
          if (project.images && project.images.length > 1) {
            const newIndex = (zoomedImage.imageIdx + 1) % project.images.length
            setZoomedImage({ ...zoomedImage, imageIdx: newIndex })
          }
        }
      }
    }
    window.addEventListener('keydown', handleKeyboard)
    return () => window.removeEventListener('keydown', handleKeyboard)
  }, [zoomedImage, slug])

  useEffect(() => {
    if (slug !== 'myproduct') return

    const originalTexts = [
      'Solo Founder',
      "I've been solely building my own product",
      'My goal is to get 5% of the market until the end of 2026',
      'priroda.tech'
    ]

    const sequence = [0, 1, 2, 3]
    let currentIndex = 0
    let initialDelay = true

    const scheduleGlitch = () => {
      const delay = initialDelay ? 5000 : 3000
      initialDelay = false

      const timeout = setTimeout(() => {
        const elementIndex = sequence[currentIndex]
        const originalText = originalTexts[elementIndex]
        let phase = 0

        const interval = setInterval(() => {
          const isElement2 = elementIndex === 2
          
          if (phase < 10) {
            setDisplayTexts(prev => {
              const newTexts = [...prev]
              if (isElement2) {
                const glitchStart = originalText.indexOf('5% of the market')
                const glitchEnd = glitchStart + '5% of the market'.length
                newTexts[elementIndex] = rangeGlitchText(originalText, glitchStart, glitchEnd, 1)
              } else {
                newTexts[elementIndex] = glitchText(originalText)
              }
              return newTexts
            })
          } else if (phase < 20) {
            const progress = (phase - 10) / 10
            setDisplayTexts(prev => {
              const newTexts = [...prev]
              if (isElement2) {
                const glitchStart = originalText.indexOf('5% of the market')
                const glitchEnd = glitchStart + '5% of the market'.length
                newTexts[elementIndex] = rangeGlitchText(originalText, glitchStart, glitchEnd, 1 - progress)
              } else {
                newTexts[elementIndex] = partialGlitchText(originalText, 1 - progress)
              }
              return newTexts
            })
          } else {
            setDisplayTexts(prev => {
              const newTexts = [...prev]
              newTexts[elementIndex] = originalText
              return newTexts
            })
            clearInterval(interval)
            currentIndex = (currentIndex + 1) % sequence.length
            scheduleGlitch()
          }
          phase++
        }, 50)
      }, delay)

      return () => clearTimeout(timeout)
    }

    scheduleGlitch()
  }, [slug])

  useEffect(() => {
    if (slug !== 'freelance') return

    const applyHash = () => {
      const hashId = window.location.hash.replace('#', '')
      if (!hashId) return
      const projIdx = freelanceExperience.projects.findIndex((p: any) => p.id === hashId)
      if (projIdx === -1) return
      setExpandedProjects(prev => {
        const next = new Set(prev)
        next.add(`project-${projIdx}`)
        return next
      })
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 350)
    }

    applyHash()
    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [slug])

  useEffect(() => {
    if (slug !== 'freelance') return

    const originalTexts: { [key: string]: string } = {
      'project-0': 'Procurement Audit & Optimization',
      'project-1': 'Tax Advisory CRM',
      'project-2': 'Sports League Management App',
      'project-3': 'Casino Metrics',
      'project-4': 'Deposit Flow Redesign',
      'project-5': 'SignalSpot.io - Sales Intelligence Platform',
      'project-6': 'Commissions Module',
      'project-7': 'Character-Consistent Content Pipeline',
    }

    const freelanceWord = 'Freelance'
    let glitchingWord = true
    let currentIndex = 0
    let initialDelay = true

    const scheduleGlitch = () => {
      const delay = initialDelay ? 5000 : Math.random() * 2000 + 4000
      initialDelay = false

      const timeout = setTimeout(() => {
        let phase = 0

        const interval = setInterval(() => {
          if (glitchingWord) {
            if (phase < 10) {
              setFreelanceWordGlitch(glitchText(freelanceWord))
            } else if (phase < 20) {
              const progress = (phase - 10) / 10
              setFreelanceWordGlitch(partialGlitchText(freelanceWord, 1 - progress))
            } else {
              setFreelanceWordGlitch(freelanceWord)
              clearInterval(interval)
              glitchingWord = false
              currentIndex = 0
              scheduleGlitch()
            }
          } else {
            const sequence = Object.keys(originalTexts)
            const elementKey = sequence[currentIndex]
            const originalText = originalTexts[elementKey]

            if (phase < 10) {
              setFreelanceDisplayTexts(prev => ({
                ...prev,
                [elementKey]: glitchText(originalText)
              }))
            } else if (phase < 20) {
              const progress = (phase - 10) / 10
              setFreelanceDisplayTexts(prev => ({
                ...prev,
                [elementKey]: partialGlitchText(originalText, 1 - progress)
              }))
            } else {
              setFreelanceDisplayTexts(prev => ({
                ...prev,
                [elementKey]: originalText
              }))
              clearInterval(interval)
              currentIndex = (currentIndex + 1) % sequence.length
              if (currentIndex === 0) {
                glitchingWord = true
              }
              scheduleGlitch()
            }
          }
          phase++
        }, 50)
      }, delay)

      return () => clearTimeout(timeout)
    }

    scheduleGlitch()
  }, [slug])

  useEffect(() => {
    if (slug !== 'roboticspm') return

    const originalTexts: { [key: string]: string } = {
      'micro-fulfillment-centers': 'micro-fulfillment centers',
      'onboarding-retailers': 'onboarding of new grocery retailers.',
      'rollout-time': 'New product rollout time reduced from weeks to days',
    }

    const sequence = Object.keys(originalTexts)
    let currentIndex = 0
    let initialDelay = true

    const scheduleGlitch = () => {
      const delay = initialDelay ? 5000 : Math.random() * 2000 + 4000
      initialDelay = false

      const timeout = setTimeout(() => {
        const elementKey = sequence[currentIndex]
        const originalText = originalTexts[elementKey]
        let phase = 0

        const interval = setInterval(() => {
          if (phase < 10) {
            setRoboticspmGlitchTexts(prev => ({
              ...prev,
              [elementKey]: glitchText(originalText)
            }))
          } else if (phase < 20) {
            const progress = (phase - 10) / 10
            setRoboticspmGlitchTexts(prev => ({
              ...prev,
              [elementKey]: partialGlitchText(originalText, 1 - progress)
            }))
          } else {
            setRoboticspmGlitchTexts(prev => ({
              ...prev,
              [elementKey]: originalText
            }))
            clearInterval(interval)
            currentIndex = (currentIndex + 1) % sequence.length
            scheduleGlitch()
          }
          phase++
        }, 50)
      }, delay)

      return () => clearTimeout(timeout)
    }

    scheduleGlitch()
  }, [slug])

  const experience = experiences[slug]

  if (!slug) {
    return null
  }

  if (!experience) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-light text-neutral-100 mb-4">Experience not found</h1>
          <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">
            ← Back to portfolio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100" style={{ paddingLeft: '10px', paddingRight: '10px' }}>
      <style>{`
        html {
          background-color: #0a0a0a;
        }
        body {
          background-color: #0a0a0a;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }
        .hover-laser {
          position: relative;
          transition: all 0.3s ease;
        }
        .hover-laser::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: linear-gradient(90deg, 
            #00FFC8 0%,
            #FF00FF 50%,
            #F0FF00 100%
          );
          transition: width 0.3s ease;
        }
        .hover-laser:hover::after {
          width: 100%;
        }
        @keyframes neonAppear {
          0% {
            color: #d4d4d8;
            text-shadow: none;
          }
          100% {
            color: #fbbf24;
            text-shadow: 0 0 5px #fbbf24, 0 0 10px #f59e0b, 0 0 20px #f59e0b;
          }
        }
        @keyframes neonPulse {
          0%, 100% {
            color: #fbbf24;
            text-shadow: 0 0 5px #fbbf24, 0 0 10px #f59e0b, 0 0 20px #f59e0b;
          }
          50% {
            color: #fde047;
            text-shadow: 0 0 8px #fde047, 0 0 15px #fbbf24, 0 0 25px #f59e0b;
          }
        }
        .neon-back-link {
          animation: neonAppear 1s ease-out forwards, neonPulse 1.5s ease-in-out 1s infinite;
        }
      `}</style>

      <section className="relative min-h-screen flex items-center justify-center px-3 md:px-6 lg:px-12 py-20">
        <Link href="/experience" className="neon-back-link absolute top-20 left-1/2 transform -translate-x-1/2 inline-flex items-center gap-2 text-2xl hover:text-neutral-50 transition-colors text-center justify-center z-50">
          <span>←</span>
          <span>Back</span>
        </Link>

        <div className="max-w-4xl w-full">

          <div>
            <div className="mb-8 pt-8 pb-8">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-4 hover-laser text-neutral-100 hidden md:block" style={{ paddingTop: '150px', minHeight: '160px' }}>
                {slug === 'myproduct' ? displayTexts[0] : slug === 'freelance' ? freelanceWordGlitch + ' Product Builder' : experience.title}
              </h1>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wide mb-4 hover-laser text-neutral-100 md:hidden" style={{ paddingTop: '150px' }}>
                {slug === 'myproduct' ? displayTexts[0] : slug === 'freelance' ? freelanceWordGlitch : experience.title}
                <br />
                {slug === 'freelance' ? freelanceDisplayTexts['title-part'] : ''}
              </h1>
              {slug === 'myproduct' ? (
                <a 
                  href="https://priroda.tech" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-2xl md:text-3xl font-light text-neutral-300 mb-2 hover:text-neutral-100 transition-colors block"
                >
                  {displayTexts[3]}
                </a>
              ) : (
                <p className="text-2xl md:text-3xl font-light text-neutral-300 mb-2">
                  {experience.company}
                </p>
              )}
              <div className="inline-block px-3 py-1 bg-neutral-900/50 border border-neutral-800/50 rounded-sm mb-6">
                <span className="text-sm text-neutral-400">{experience.duration}</span>
              </div>
              <p className="text-lg text-neutral-400 font-light">
                {experience.overview}
              </p>
            </div>

            <div className="my-12">
              <img
                src={experience.logo || `/experienceicons/${slug === 'myproduct' ? 'priroda' : experience.slug}.png`}
                alt={`${experience.title} Logo`}
                style={{ maxWidth: '60px', height: 'auto', opacity: 0.8 }}
              />
            </div>

            {slug === 'professormadrid' && (
              <div className="my-12">
                <ProfessorMadridLinks />
              </div>
            )}

            {slug === 'planhat' && (
              <div style={{ marginTop: '48px', marginBottom: '64px' }}>
                <IntegrationsHub />
                <p className="text-base leading-relaxed text-neutral-400 font-light" style={{ marginTop: '32px', maxWidth: '720px', marginLeft: 'auto', marginRight: 'auto' }}>
                  This picture serves as a testament to my journey as an integration specialist, showcasing my passion and commitment to the field from the very beginning. Right from my first project, I recognized the importance of seamless connections between systems, which laid the groundwork for my career. Over the years, I&apos;ve honed my skills, turning complex integration challenges into streamlined solutions that drive success. My dedication has not only shaped me professionally but has also contributed significantly to the organizations I&apos;ve worked with.
                </p>
              </div>
            )}

            {experience.videoDemo && slug !== 'roboticspm' && slug !== 'lead_ba' && (
              <div className="my-16">
                <h2 className="text-2xl font-light text-neutral-200 mb-6">Project Demo</h2>
                <div className="aspect-video rounded-sm overflow-hidden bg-neutral-900/30 border border-neutral-800/50">
                  {experience.videoDemo.videoUrl ? (
                    <video controls className="w-full h-full" style={{ backgroundColor: '#000' }}>
                      <source src={experience.videoDemo.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <iframe
                      src={`https://www.youtube.com/embed/${experience.videoDemo.youtubeId}${experience.videoDemo.startTime ? `?start=${experience.videoDemo.startTime}` : ''}`}
                      title={experience.videoDemo.title}
                      className="w-full h-full"
                      frameBorder="0"
                      allowFullScreen
                    />
                  )}
                </div>
              </div>
            )}

            {slug === 'myproduct' && <PrirodaShowcase />}

            {experience.architectureImage && (
              <div className="my-16">
                <h2 className="text-2xl font-light text-neutral-200 mb-6">{experience.architectureImage.title}</h2>
                <div className="rounded-sm overflow-hidden bg-neutral-900/30 border border-neutral-800/50">
                  <img
                    src={experience.architectureImage.imageUrl}
                    alt={experience.architectureImage.title}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            )}

            {!experience.detailedContent && slug !== 'freelance' && (
              <>
                <div className="my-16">
                  <h2 className="text-2xl font-light text-neutral-200 mb-6">Overview</h2>
                  <div className="prose prose-invert max-w-none">
                    <div className="space-y-4 text-neutral-300 font-light leading-relaxed">
                      {experience.description && experience.description.map((desc: string, idx: number) => (
                        <p key={idx} className="text-lg">• {desc}</p>
                      ))}
                    </div>
                  </div>
                </div>

                {experience.achievements && (
                  <div className="my-16">
                    <h2 className="text-2xl font-light text-neutral-200 mb-6">Key Achievements</h2>
                    <div className="space-y-3">
                      {experience.achievements.map((achievement: string, idx: number) => (
                        <div key={idx} className="flex gap-4">
                          <span className="text-cyan-400 font-light text-lg">✓</span>
                          <span className="text-neutral-300 font-light text-lg">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {experience.projects && slug === 'freelance' && (
              <div style={{ paddingTop: '32px', paddingBottom: '20px' }}>
                <h2 className="text-2xl font-light text-neutral-200 mb-6">Projects Delivered</h2>
                <div style={{ paddingTop: '24px' }}>
                  {experience.projects.map((project: any, idx: number) => {
                    const isExpanded = expandedProjects.has(`project-${idx}`)
                    const hasExpandableContent = !!(project.bulletPoints?.length || project.details?.trim() || project.videoUrl || project.images?.length)
                    return (
                      <div key={idx} id={project.id} className="border border-neutral-800/50 bg-neutral-900/20 rounded-sm overflow-hidden" style={{ marginBottom: '24px', paddingTop: '16px', paddingBottom: '16px', scrollMarginTop: '96px' }}>
                        <div className="px-6" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
                          <div className="flex justify-between items-start gap-4 mb-3">
                            <button
                              onClick={() => {
                                const link = `${window.location.origin}/experience/freelance#${project.id}`
                                navigator.clipboard?.writeText(link)
                                window.history.replaceState(null, '', `#${project.id}`)
                                setCopiedProjectId(project.id)
                                setTimeout(() => setCopiedProjectId(null), 2000)
                              }}
                              title="Copy link to this case"
                              className="order-2 text-neutral-500 hover:text-cyan-400 transition-colors text-sm font-light flex-shrink-0"
                              style={{ marginTop: '6px' }}
                            >
                              {copiedProjectId === project.id ? '✓ link copied' : '🔗'}
                            </button>
                            <div className="flex-1">
                              <div className="flex items-start gap-3">
                                {project.logo && (
                                  <img
                                    src={project.logo}
                                    alt=""
                                    style={{ width: '40px', height: '40px', flexShrink: 0, opacity: 0.85, borderRadius: '8px', marginTop: '2px' }}
                                  />
                                )}
                              <h3 className={`text-xl font-light text-neutral-100 mb-2 ${slug === 'freelance' ? 'hover-laser' : ''}`} style={{ minHeight: '56px' }}>
                                {slug === 'freelance'
                                  ? project.url
                                    ? <a href={project.url} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
                                        {(projectPrefixes[`project-${idx}`] || '') + freelanceDisplayTexts[`project-${idx}`]}
                                      </a>
                                    : (projectPrefixes[`project-${idx}`] || '') + freelanceDisplayTexts[`project-${idx}`]
                                  : project.name}
                              </h3>
                              </div>
                              <p className="text-sm text-neutral-400 mb-3">{project.duration}</p>
                            </div>
                          </div>
                          
                          <p className="text-neutral-300 font-light leading-relaxed" style={{ marginBottom: '16px' }}>{project.overview}</p>
                          
                          {project.tags && project.tags.length > 0 && (
                            <div style={{ marginBottom: '16px' }} className="flex flex-wrap gap-2">
                              {project.tags.map((tag: string, tagIdx: number) => (
                                <span
                                  key={tagIdx}
                                  className="inline-block px-3 py-1 bg-neutral-800/50 border border-neutral-700/50 rounded-full text-xs font-light text-neutral-300"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                          
                          {hasExpandableContent && (
                            <button
                              onClick={() => {
                                setExpandedProjects(prev => {
                                  const next = new Set(prev)
                                  if (next.has(`project-${idx}`)) {
                                    next.delete(`project-${idx}`)
                                  } else {
                                    next.add(`project-${idx}`)
                                  }
                                  return next
                                })
                              }}
                              className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-light flex items-center gap-2"
                              style={{ marginTop: '12px' }}
                            >
                              {isExpanded ? '▼' : '▶'} More Info
                            </button>
                          )}
                        </div>
                        
                        {isExpanded && (
                          <div className="border-t border-neutral-800/50 bg-neutral-900/10" style={{ padding: '24px 24px' }}>
                            {project.videoUrl && (
                              <div style={{ marginBottom: '24px' }}>
                                <video 
                                  controls 
                                  style={{ width: '100%', borderRadius: '4px', backgroundColor: '#000' }}
                                >
                                  <source src={project.videoUrl} type="video/mp4" />
                                  Your browser does not support the video tag.
                                </video>
                              </div>
                            )}
                            {project.images && (
                              <div style={{ marginBottom: '24px' }}>
                                <div 
                                  style={{ position: 'relative', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}
                                  onTouchStart={(e) => handleTouchStart(`project-${idx}`, e)}
                                  onTouchEnd={(e) => handleTouchEnd(`project-${idx}`, project.images.length, e)}
                                >
                                  <button
                                    onClick={() => {
                                      const currentIndex = carouselIndices[`project-${idx}`] || 0
                                      setCarouselIndices(prev => ({
                                        ...prev,
                                        [`project-${idx}`]: (currentIndex - 1 + project.images.length) % project.images.length
                                      }))
                                    }}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      backgroundColor: 'rgba(6, 182, 212, 0.2)',
                                      border: '1px solid rgba(6, 182, 212, 0.3)',
                                      borderRadius: '4px',
                                      color: '#06b6d4',
                                      cursor: 'pointer',
                                      padding: '8px',
                                      transition: 'all 0.3s',
                                      flexShrink: 0,
                                      width: '40px',
                                      height: '40px'
                                    }}
                                    onMouseEnter={(e) => {
                                      e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.3)'
                                    }}
                                    onMouseLeave={(e) => {
                                      e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.2)'
                                    }}
                                    aria-label="Previous image"
                                  >
                                    <FiChevronLeft size={20} />
                                  </button>

                                  <div style={{ flex: 1 }}>
                                    <img 
                                      src={project.images[carouselIndices[`project-${idx}`] || 0]} 
                                      alt={`Casino Metrics ${(carouselIndices[`project-${idx}`] || 0) + 1}`}
                                      style={{ width: '100%', borderRadius: '4px', display: 'block', cursor: 'pointer' }}
                                      onClick={() => setZoomedImage({ projectIdx: idx, imageIdx: carouselIndices[`project-${idx}`] || 0 })}
                                    />
                                  </div>

                                  <button
                                    onClick={() => {
                                      const currentIndex = carouselIndices[`project-${idx}`] || 0
                                      setCarouselIndices(prev => ({
                                        ...prev,
                                        [`project-${idx}`]: (currentIndex + 1) % project.images.length
                                      }))
                                    }}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      backgroundColor: 'rgba(6, 182, 212, 0.2)',
                                      border: '1px solid rgba(6, 182, 212, 0.3)',
                                      borderRadius: '4px',
                                      color: '#06b6d4',
                                      cursor: 'pointer',
                                      padding: '8px',
                                      transition: 'all 0.3s',
                                      flexShrink: 0,
                                      width: '40px',
                                      height: '40px'
                                    }}
                                    onMouseEnter={(e) => {
                                      e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.3)'
                                    }}
                                    onMouseLeave={(e) => {
                                      e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.2)'
                                    }}
                                    aria-label="Next image"
                                  >
                                    <FiChevronRight size={20} />
                                  </button>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '12px' }}>
                                  {project.images.map((_: string, imgIdx: number) => (
                                    <button
                                      key={imgIdx}
                                      onClick={() => setCarouselIndices(prev => ({ ...prev, [`project-${idx}`]: imgIdx }))}
                                      style={{
                                        width: '8px',
                                        height: '8px',
                                        borderRadius: '50%',
                                        backgroundColor: (carouselIndices[`project-${idx}`] || 0) === imgIdx ? '#06b6d4' : '#404040',
                                        border: 'none',
                                        cursor: 'pointer',
                                        transition: 'background-color 0.3s'
                                      }}
                                      aria-label={`Go to image ${imgIdx + 1}`}
                                    />
                                  ))}
                                </div>
                              </div>
                            )}
                            {project.bulletPoints && (
                              <div className="space-y-3 mb-4">
                                {project.bulletPoints.map((bullet: string, bIdx: number) => (
                                  <div key={bIdx} className="flex gap-3">
                                    <span className="text-cyan-400 font-light text-lg flex-shrink-0">•</span>
                                    <span className="text-neutral-300 font-light">
                                      {bullet.split(/(\*\*.*?\*\*)/g).map((part: string, partIdx: number) => {
                                        if (part.startsWith('**') && part.endsWith('**')) {
                                          return (
                                            <strong key={partIdx} className="font-medium">
                                              {part.slice(2, -2)}
                                            </strong>
                                          )
                                        }
                                        return <span key={partIdx}>{part}</span>
                                      })}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                            {project.details && (
                              <div className="text-neutral-300 font-light mb-4 prose prose-invert max-w-none" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                                {project.details.split('\n').map((line: string, lineIdx: number) => {
                                  if (line.startsWith('###')) {
                                    return (
                                      <h3 key={lineIdx} className="text-lg font-light text-neutral-100 mb-3 mt-4">
                                        {line.replace(/^###\s*/, '').trim()}
                                      </h3>
                                    )
                                  }
                                  if (line.startsWith('####')) {
                                    return (
                                      <h4 key={lineIdx} className="text-base font-light text-neutral-200 mb-2 mt-3">
                                        {line.replace(/^####\s*/, '').trim()}
                                      </h4>
                                    )
                                  }
                                  if (line.trim() === '---') {
                                    return <div key={lineIdx} style={{ height: '1px', backgroundColor: '#404040', margin: '16px 0' }} />
                                  }
                                  if (line.trim().startsWith('-')) {
                                    return (
                                      <div key={lineIdx} className="flex gap-3 mb-2 ml-4">
                                        <span className="text-cyan-400 flex-shrink-0">•</span>
                                        <span>
                                          {line.replace(/^-\s*/, '').split(/(\*\*.*?\*\*)/g).map((part: string, partIdx: number) => {
                                            if (part.startsWith('**') && part.endsWith('**')) {
                                              return (
                                                <strong key={partIdx} className="font-medium">
                                                  {part.slice(2, -2)}
                                                </strong>
                                              )
                                            }
                                            return <span key={partIdx}>{part}</span>
                                          })}
                                        </span>
                                      </div>
                                    )
                                  }
                                  if (line.trim() === '') {
                                    return <div key={lineIdx} style={{ height: '8px' }} />
                                  }
                                  return (
                                    <p key={lineIdx} className="mb-2">
                                      {line.split(/(\*\*.*?\*\*)/g).map((part: string, partIdx: number) => {
                                        if (part.startsWith('**') && part.endsWith('**')) {
                                          return (
                                            <strong key={partIdx} className="font-medium">
                                              {part.slice(2, -2)}
                                            </strong>
                                          )
                                        }
                                        return <span key={partIdx}>{part}</span>
                                      })}
                                    </p>
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {experience.projects && slug !== 'freelance' && slug !== 'consultant' && slug !== 'planhat' && (
              <div className="my-16">
                <h2 className="text-2xl font-light text-neutral-200 mb-6">Projects</h2>
                <div className="space-y-6">
                  {experience.projects.map((project: any, idx: number) => (
                    <div key={idx} className="border border-neutral-800/50 bg-neutral-900/20 rounded-sm p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-light text-neutral-100">{project.name}</h3>
                        {project.url && (
                          <a 
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-light"
                          >
                            Visit →
                          </a>
                        )}
                      </div>
                      <p className="text-sm text-neutral-400 mb-3 font-light">{project.duration}</p>
                      <p className="text-neutral-300 font-light">{project.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {experience.platforms && (
              <div className="my-16">
                <h2 className="text-2xl font-light text-neutral-200 mb-6">Platforms</h2>
                <div className="space-y-4">
                  {experience.platforms.map((platform: any, idx: number) => (
                    <a 
                      key={idx}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-neutral-800/50 bg-neutral-900/20 rounded-sm p-6 hover:border-neutral-700/50 transition-colors"
                    >
                      <h3 className="text-lg font-light text-cyan-400 hover:text-cyan-300 mb-2">{platform.name}</h3>
                      <p className="text-neutral-300 font-light">{platform.description}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {experience.resources && !experience.detailedContent && (
              <div className="my-16 pt-8 pb-8">
                <h2 className="text-2xl font-light text-neutral-200 mb-6">Resources</h2>
                <div className="space-y-3">
                  {experience.resources.map((resource: any, idx: number) => (
                    <a 
                      key={idx}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-cyan-400 hover:text-cyan-300 transition-colors font-light hover-laser"
                    >
                      {resource.title} →
                    </a>
                  ))}
                </div>
              </div>
            )}

            {experience.detailedContent && slug === 'freelance' && (
              <div className="prose prose-invert max-w-none mb-12">
                <div className="space-y-8 text-neutral-300 font-light leading-relaxed">
                  {experience.detailedContent.split('\n\n').map((section: string, idx: number) => {
                    if (section.trim().startsWith('## Overview')) {
                      const content = section.replace('## Overview', '').trim()
                      return (
                        <div key={idx} style={{ paddingTop: '32px', paddingBottom: '20px' }}>
                          <h3 className="text-3xl font-light text-neutral-100 mb-4">Overview</h3>
                          <p className="text-base leading-relaxed text-neutral-300 mb-4">{content.split('\n')[0]}</p>
                        </div>
                      )
                    }
                    if (section.trim().startsWith('## Methodology')) {
                      return (
                        <div key={idx} style={{ paddingTop: '32px', paddingBottom: '20px' }}>
                          <h3 className="text-3xl font-light text-neutral-100 mb-4">Methodology</h3>
                          <div className="space-y-3">
                            {section.split('\n').filter((line: string) => line.trim().startsWith('-')).map((line: string, lineIdx: number) => (
                              <div key={lineIdx} className="flex gap-3">
                                <span className="text-neutral-400 flex-shrink-0 text-lg">○</span>
                                <p className="text-base leading-relaxed text-neutral-300">
                                  {line.replace('- ', '')}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    }
                    if (section.trim().startsWith('## Key Learnings')) {
                      return (
                        <div key={idx} style={{ paddingTop: '32px', paddingBottom: '20px' }}>
                          <h3 className="text-3xl font-light text-neutral-100 mb-4">Key Learnings</h3>
                          <div className="space-y-3">
                            {section.split('\n').filter((line: string) => line.trim().startsWith('-')).map((line: string, lineIdx: number) => (
                              <div key={lineIdx} className="flex gap-3">
                                <span className="text-neutral-400 flex-shrink-0 text-lg">○</span>
                                <p className="text-base leading-relaxed text-neutral-300">
                                  {line.replace('- ', '')}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    }
                    return null
                  })}
                </div>
              </div>
            )}

            {experience.detailedContent && slug !== 'freelance' && (
              <div className={slug === 'professormadrid' ? 'flex flex-col md:flex-row-reverse md:items-start gap-10' : ''}>
              {slug === 'professormadrid' && experience.screenshots && (
                <aside className="w-[240px] max-w-full mx-auto md:w-[250px] shrink-0 md:sticky md:top-24" style={{ paddingTop: '32px' }}>
                  <ScreenshotCarousel shots={experience.screenshots} />
                </aside>
              )}
              <div className="prose prose-invert max-w-none min-w-0 flex-1">
                <div className="space-y-8 text-neutral-300 font-light leading-relaxed">
                  {experience.detailedContent.split('\n\n').map((section: string, idx: number) => {
                    const isProductOverview = section.trim().startsWith('## Product Overview')
                    
                    return (
                      <div key={idx}>
                        {(() => {
                          if (section.trim().startsWith('###')) {
                      const heading = section.replace('### ', '').trim()
                      const isExpanded = expandedProjects.has(`project-${idx}`)
                      
                      if (slug === 'freelance') {
                        return (
                          <div key={idx}>
                            <button
                              onClick={() => {
                                setExpandedProjects(prev => {
                                  const next = new Set(prev)
                                  if (next.has(`project-${idx}`)) {
                                    next.delete(`project-${idx}`)
                                  } else {
                                    next.add(`project-${idx}`)
                                  }
                                  return next
                                })
                              }}
                              className="w-full flex items-center justify-between px-6 py-4 border border-neutral-800/50 bg-neutral-900/20 rounded-sm hover:border-neutral-700/50 transition-colors text-left"
                              style={{ paddingTop: '24px', paddingBottom: '16px' }}
                            >
                              <h4 className="text-xl font-light text-neutral-100">
                                {heading}
                              </h4>
                              <FiChevronDown 
                                size={20} 
                                className={`flex-shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                              />
                            </button>
                            {isExpanded && (
                              <div className="mt-4 px-6 py-4 border border-neutral-800/30 border-t-0 bg-neutral-900/10 rounded-b-sm">
                                <p className="text-base leading-relaxed text-neutral-300">
                                  {section.split('\n').slice(1).join('\n').trim()}
                                </p>
                              </div>
                            )}
                          </div>
                        )
                      }
                      
                      return (
                        <div key={idx} style={{ paddingTop: '24px', paddingBottom: '16px' }}>
                          <h4 className="text-xl font-light text-neutral-100 mb-3">
                            {heading}
                          </h4>
                        </div>
                      )
                    }
                    if (section.trim().startsWith('##')) {
                      const heading = section.replace('## ', '').trim()
                      return (
                        <div key={idx} style={{ paddingTop: '32px', paddingBottom: '20px' }}>
                          <h3 className="text-3xl font-light text-neutral-100 mb-4 hover-laser">
                            {heading}
                          </h3>
                        </div>
                      )
                    }
                    if (section.trim().startsWith('-')) {
                      return (
                        <div key={idx} className="space-y-3" style={{ paddingTop: '16px', paddingBottom: '16px' }}>
                          {section.split('\n').filter((line: string) => line.trim()).map((line: string, lineIdx: number) => (
                            <div key={lineIdx} className="flex gap-3">
                              <span className="text-neutral-400 flex-shrink-0 text-lg">○</span>
                              <p className="text-base leading-relaxed text-neutral-300">
                                {line.replace('- ', '').split(/(\*\*[^*]+\*\*)/g).map((part: string, partIdx: number) =>
                                  part.startsWith('**') && part.endsWith('**')
                                    ? <strong key={partIdx} className="font-medium text-neutral-100">{part.slice(2, -2)}</strong>
                                    : part
                                )}
                              </p>
                            </div>
                          ))}
                        </div>
                      )
                    }
                    return (
                      <p className="text-base leading-relaxed text-neutral-300" style={{ paddingTop: '16px', paddingBottom: '16px' }}>
                        {(() => {
                          let processedSection = section
                          const glitchPhrases = [
                            { original: "I've been solely building my own product", index: 1 },
                            { original: 'My goal is to get 5% of the market until the end of 2026', index: 2 }
                          ]
                          
                          return processedSection.split(/(\[[^\]]+\]\([^\)]+\))/g).map((part: string, i: number) => {
                            const linkMatch = part.match(/\[([^\]]+)\]\(([^\)]+)\)/)
                            if (linkMatch) {
                              return (
                                <a
                                  key={i}
                                  href={linkMatch[2]}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-cyan-400 hover:text-cyan-300 transition-colors hover-laser"
                                >
                                  {linkMatch[1]}
                                </a>
                              )
                            }
                            
                            let result = part
                            for (const phrase of glitchPhrases) {
                              if (part.includes(phrase.original)) {
                                result = part.replace(phrase.original, displayTexts[phrase.index])
                              }
                            }
                            
                            if (slug === 'roboticspm') {
                              const roboticspmPhrases = [
                                { original: 'micro-fulfillment centers', key: 'micro-fulfillment-centers' },
                                { original: 'onboarding of new grocery retailers.', key: 'onboarding-retailers' },
                                { original: 'New product rollout time reduced from weeks to days', key: 'rollout-time' }
                              ]
                              for (const phrase of roboticspmPhrases) {
                                if (result.includes(phrase.original)) {
                                  result = result.replace(phrase.original, roboticspmGlitchTexts[phrase.key])
                                }
                              }
                            }
                            
                            return result
                          })
                        })()}
                      </p>
                    )
                        })()}
                        {slug === 'professormadrid' && section.trim() === '## Links' && (
                          <div style={{ marginTop: '8px', marginBottom: '16px' }}>
                            <ProfessorMadridLinks />
                          </div>
                        )}
                        {slug === 'professormadrid' && section.trim() === '## Traction' && experience.metrics && (
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3" style={{ marginTop: '8px', marginBottom: '16px' }}>
                            {experience.metrics
                              .filter((m: any) => m.value || process.env.NODE_ENV === 'development')
                              .map((m: any) => (
                                <div key={m.label} style={{ padding: '14px 16px' }} className={`rounded-sm border ${m.value ? 'border-neutral-800/50 bg-neutral-900/20' : 'border-dashed border-amber-400/60 bg-amber-400/5'}`}>
                                  <div className={`text-3xl font-light ${m.value ? 'text-neutral-100' : 'text-amber-300 text-base'}`}>{m.value || m.todo}</div>
                                  <div className="text-sm text-neutral-400 mt-1">{m.label}</div>
                                  {m.note && <div className="text-xs text-neutral-500 mt-1">{m.note}</div>}
                                </div>
                              ))}
                          </div>
                        )}
                        {isProductOverview && slug === 'roboticspm' && experience.videoDemo && (
                          <div style={{ marginTop: '32px', marginBottom: '32px' }}>
                            <div className="aspect-video rounded-sm overflow-hidden bg-neutral-900/30 border border-neutral-800/50">
                              <iframe
                                src={`https://www.youtube.com/embed/${experience.videoDemo.youtubeId}${experience.videoDemo.startTime ? `?start=${experience.videoDemo.startTime}` : ''}`}
                                title={experience.videoDemo.title}
                                className="w-full h-full"
                                frameBorder="0"
                                allowFullScreen
                              />
                            </div>
                          </div>
                        )}
                        {isProductOverview && slug === 'lead_ba' && experience.videoDemo && (
                          <div style={{ marginTop: '32px', marginBottom: '32px' }}>
                            <div className="aspect-video rounded-sm overflow-hidden bg-neutral-900/30 border border-neutral-800/50">
                              <iframe
                                src={`https://www.youtube.com/embed/${experience.videoDemo.youtubeId}${experience.videoDemo.startTime ? `?start=${experience.videoDemo.startTime}` : ''}`}
                                title={experience.videoDemo.title}
                                className="w-full h-full"
                                frameBorder="0"
                                allowFullScreen
                              />
                            </div>
                          </div>
                        )}
                        {isProductOverview && slug === 'lead_po' && experience.carouselImages && (
                          <div style={{ marginTop: '32px', marginBottom: '32px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <button
                                onClick={() => {
                                  const currentIndex = carouselIndices['lead_po-carousel'] || 0
                                  setCarouselIndices(prev => ({
                                    ...prev,
                                    'lead_po-carousel': (currentIndex - 1 + experience.carouselImages.length) % experience.carouselImages.length
                                  }))
                                }}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  backgroundColor: 'rgba(6, 182, 212, 0.2)',
                                  border: '1px solid rgba(6, 182, 212, 0.3)',
                                  borderRadius: '4px',
                                  color: '#06b6d4',
                                  cursor: 'pointer',
                                  padding: '8px',
                                  transition: 'all 0.3s',
                                  flexShrink: 0,
                                  width: '40px',
                                  height: '40px'
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.3)'
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.2)'
                                }}
                                aria-label="Previous image"
                              >
                                <FiChevronLeft size={20} />
                              </button>

                              <div style={{ flex: 1 }}>
                                <img
                                  src={experience.carouselImages[carouselIndices['lead_po-carousel'] || 0]}
                                  alt={`Boosta ${(carouselIndices['lead_po-carousel'] || 0) + 1}`}
                                  style={{ width: '100%', borderRadius: '4px', display: 'block' }}
                                />
                              </div>

                              <button
                                onClick={() => {
                                  const currentIndex = carouselIndices['lead_po-carousel'] || 0
                                  setCarouselIndices(prev => ({
                                    ...prev,
                                    'lead_po-carousel': (currentIndex + 1) % experience.carouselImages.length
                                  }))
                                }}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  backgroundColor: 'rgba(6, 182, 212, 0.2)',
                                  border: '1px solid rgba(6, 182, 212, 0.3)',
                                  borderRadius: '4px',
                                  color: '#06b6d4',
                                  cursor: 'pointer',
                                  padding: '8px',
                                  transition: 'all 0.3s',
                                  flexShrink: 0,
                                  width: '40px',
                                  height: '40px'
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.3)'
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.2)'
                                }}
                                aria-label="Next image"
                              >
                                <FiChevronRight size={20} />
                              </button>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '12px' }}>
                              {experience.carouselImages.map((_: string, imgIdx: number) => (
                                <button
                                  key={imgIdx}
                                  onClick={() => setCarouselIndices(prev => ({ ...prev, 'lead_po-carousel': imgIdx }))}
                                  style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: (carouselIndices['lead_po-carousel'] || 0) === imgIdx ? '#06b6d4' : '#404040',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'background-color 0.3s'
                                  }}
                                  aria-label={`Go to image ${imgIdx + 1}`}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
              </div>
            )}
          </div>

            {experience.projects && (slug === 'consultant' || slug === 'planhat') && (
              <div style={{ paddingTop: '32px', paddingBottom: '20px' }}>
                <h2 className="text-2xl font-light text-neutral-200 mb-6">{slug === 'planhat' ? 'Case Studies (Anonymized)' : 'Examples of projects delivered'}</h2>
                <div style={{ paddingTop: '24px' }}>
                  {experience.projects.map((project: any, idx: number) => (
                    <div key={idx} className="border border-neutral-800/50 bg-neutral-900/20 rounded-sm overflow-hidden" style={{ marginBottom: '24px', paddingTop: '16px', paddingBottom: '16px' }}>
                      <div className="px-6" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
                        <div className="flex justify-between items-start gap-4 mb-3">
                          <div className="flex-1">
                            <h3 className="text-xl font-light text-neutral-100 mb-2 hover-laser" style={{ minHeight: '56px' }}>
                              {project.name}
                            </h3>
                          </div>
                        </div>
                        
                        <p className="text-neutral-300 font-light leading-relaxed" style={{ marginBottom: '16px' }}>{project.overview}</p>
                        
                        {project.tags && project.tags.length > 0 && (
                          <div style={{ marginBottom: '16px' }} className="flex flex-wrap gap-2">
                            {project.tags.map((tag: string, tagIdx: number) => (
                              <span
                                key={tagIdx}
                                className="inline-block px-3 py-1 bg-neutral-800/50 border border-neutral-700/50 rounded-full text-xs font-light text-neutral-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {experience.skills && (
              <div className="my-16 pt-8 pb-8">
                <h3 className="text-3xl font-light text-neutral-100 mb-4 hover-laser">Tools and Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {experience.skills.map((skill: string, idx: number) => (
                    <span
                      key={idx}
                      className="inline-block px-4 py-2 bg-neutral-800/50 border border-neutral-700/50 rounded-full text-sm font-light text-neutral-300 hover:border-neutral-600/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

          <div className="mt-24 flex justify-center">
            <Link 
              href="/experience" 
              className="neon-back-link inline-flex items-center gap-2 text-2xl hover:text-neutral-50 transition-colors text-center justify-center"
              style={{ paddingTop: '40px', paddingBottom: '40px' }}
            >
              <span>←</span>
              <span>Back</span>
            </Link>
          </div>
        </div>
      </section>

      {zoomedImage !== null && experience.projects && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
            cursor: 'pointer'
          }}
          onClick={() => setZoomedImage(null)}
        >
          <div 
            style={{
              position: 'relative',
              maxWidth: '90vw',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={experience.projects[zoomedImage.projectIdx].images[zoomedImage.imageIdx]} 
              alt="Zoomed view"
              style={{
                maxWidth: '100%',
                maxHeight: '85vh',
                borderRadius: '8px',
                objectFit: 'contain'
              }}
            />
            
            <div style={{ marginTop: '20px', display: 'flex', gap: '12px', alignItems: 'center' }}>
              {experience.projects[zoomedImage.projectIdx].images.length > 1 && (
                <>
                  <button
                    onClick={() => {
                      const project = experience.projects[zoomedImage.projectIdx]
                      const newIndex = (zoomedImage.imageIdx - 1 + project.images.length) % project.images.length
                      setZoomedImage({ ...zoomedImage, imageIdx: newIndex })
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(6, 182, 212, 0.2)',
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      borderRadius: '4px',
                      color: '#06b6d4',
                      cursor: 'pointer',
                      padding: '8px',
                      transition: 'all 0.3s',
                      width: '40px',
                      height: '40px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.3)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.2)'
                    }}
                    aria-label="Previous image"
                  >
                    <FiChevronLeft size={20} />
                  </button>

                  <span style={{ color: '#06b6d4', fontSize: '14px', minWidth: '60px', textAlign: 'center' }}>
                    {zoomedImage.imageIdx + 1} / {experience.projects[zoomedImage.projectIdx].images.length}
                  </span>

                  <button
                    onClick={() => {
                      const project = experience.projects[zoomedImage.projectIdx]
                      const newIndex = (zoomedImage.imageIdx + 1) % project.images.length
                      setZoomedImage({ ...zoomedImage, imageIdx: newIndex })
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(6, 182, 212, 0.2)',
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      borderRadius: '4px',
                      color: '#06b6d4',
                      cursor: 'pointer',
                      padding: '8px',
                      transition: 'all 0.3s',
                      width: '40px',
                      height: '40px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.3)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.2)'
                    }}
                    aria-label="Next image"
                  >
                    <FiChevronRight size={20} />
                  </button>
                </>
              )}
            </div>


          </div>
        </div>
      )}
    </div>
  )
}
