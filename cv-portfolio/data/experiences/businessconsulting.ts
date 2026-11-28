export const businessconsultingExperience = {
  id: 'consultant',
  slug: 'consultant',
  title: 'Operational Business Consultant',
  company: 'EY - Business Consulting',
  startYear: 2011,
  endYear: 2016,
  duration: '2011 - 2016',
  color: '#6366f1',
  logo: '/experienceicons/ey.png',
  overview: 'Different consulting projects across Ukraine and Kazakhstan',

  description: [
    '13 different projects across Ukraine and Kazakhstan',
    'Operational consultancy for major corporate clients: banks, government institutions, factories',
    'Helped top-management reduce operational costs, frame processes, and plan IT automations',
  ],

  detailedContent: `
## Areas of Expertise

- IT systems design
- Process optimization and change management
- KPI system development
- Building business intelligence dashboards
- Implementing budget control procedures
- Organization of project management offices

## Industries

- Corporate banking
- Government sector
- Agro
- Retail
  `,

  projects: [
    {
      id: 'agrarian-farms',
      name: 'Agrarian Farm Process Mapping & Transformation (IFC)',
      duration: 'Nov 2015 – Jun 2016 · 8 months',
      overview: 'Project funded by the International Finance Corporation with the goal of creating standard operating models for three Ukrainian farms of different scale, to be shared as best practices for the sector. Served as PM for one of the participating farms, managing project execution and delivery of models to IFC.',
      tags: ['Agro', 'Process Optimization', 'Project Management', 'Best Practices'],
    },
    {
      id: 'finance-ministry',
      name: 'System Selection & Treasury Process Design - Ministry of Finance Ukraine (World Bank)',
      duration: 'Apr 2015 – Dec 2015 · 9 months',
      overview: 'Project funded by the World Bank aiming to automate budgetary and treasury processes for the State Budget and local budgets. Developed full set of RFP documents, functional and technical requirements, process descriptions, and demonstration scenarios for core budget system components. Responsible for treasury module design.',
      tags: ['Government', 'Treasury Systems', 'Requirements Documentation', 'RFP Development'],
    },
    {
      id: 'mining-investments',
      name: 'Capital Investments & Project Management - Ukrainian Mining Complex (Ferrexpo)',
      duration: 'Jul 2014 – Mar 2015 · 9 months',
      overview: 'Transformation of the capital investments management and project management processes for a large Ukrainian mining complex. The goals were to improve budgeting and resource planning procedures and align the investment management system with supply chain and procurement processes. Delivered full set of process maps with job descriptions, prototypes of budget sheets, and functional requirements for automation.',
      tags: ['Process Mapping', 'Budget Modeling', 'Investment Management', 'Systems Design'],
    },
    {
      id: 'fleet-management',
      name: 'Cost Reduction - Real Estate & Car Fleet Management (Prominvestbank Ukraine)',
      duration: 'Jan 2014 – Jun 2014 · 6 months',
      overview: 'Analysed the bank\'s car fleet and building usage. Based on observations, proposed improvements for the asset and facilities management structure, including business cases and implementation roadmap. Responsible for the fleet management workstream.',
      tags: ['Cost Reduction', 'Asset Management', 'Facilities Management', 'Analytics'],
    },
    {
      id: 'growth-optimization',
      name: 'Process Optimization - Risk, Finance & Operations - VTB Bank (Kazakhstan)',
      duration: 'May 2013 – Nov 2013 · 7 months',
      overview: 'The bank\'s management wanted to assess readiness for growth. Analysed all processes within major functions, proposed target organizational structure, identified growth risks, and recommended improvements for process automation. Responsible for methodology of modelling and calculations, and analysis of the Operations stream.',
      tags: ['Process Optimization', 'Analytics', 'Organizational Design', 'Growth Strategy'],
    },
    {
      id: 'risk-management',
      name: 'Risk Management Redesign - VTB Bank (Kazakhstan, Basel II)',
      duration: 'Jun 2012 – Apr 2013 · 11 months',
      overview: 'Risk management function redesign according to Basel II requirements for VTB Bank. Worked closely with bank staff providing project management and expertise for redesigning risk management components and processes. Responsibilities included development of credit risk processes and tools, profitability management processes, and alignment of budgeting and control functions.',
      tags: ['Risk Management', 'Banking', 'Basel II Compliance', 'Process Design'],
    },
    {
      id: 'food-factory',
      name: 'Business Process Identification & ERP System Selection - Food Factory (Dnipropetrovsk, Ukraine)',
      duration: 'Oct 2011 – Apr 2012 · 7 months',
      overview: 'Visualized all supply chain and production processes in flowcharts and developed functional requirements for each stage and user interface elements. Enabled informed ERP system selection and implementation planning.',
      tags: ['Process Visualization', 'ERP Selection', 'Requirements Engineering', 'System Design'],
    },
  ],

  companyUrl: 'https://www.ey.com/en_ua/consulting',

  skills: [
    'Automation',
    'Systems Design',
    'Digital Transformation',
    'Analytics',
    'ERP Systems',
    'System Integration',
    'BPMN Modelling',
    'KPI Frameworks',
    'Data Workflows',
  ],
}
