export type SystemMap = {
  users: string[]
  application: { name: string; modules: string[] }
  database: string
  analysis: string
  outcome: string
}

export type Project = {
  slug: string
  title: string
  shortTitle: string
  client?: string
  category: string
  summary: string
  technologies: string[]
  /** Real screenshot, once there is one. Takes the place of the system map on the card. */
  image?: { src: string; alt: string }
  systemMap?: SystemMap
  problem: string
  objectives: string[]
  overview: string
  features: { title: string; description: string }[]
  contribution: { title: string; description: string }[]
  status: { label: string; description: string }
  repository?: string
  demo?: string
}

/**
 * Only publish projects whose status, technologies and demos are verified.
 * The first project is featured; any others appear below it in a grid.
 */
export const projects: Project[] = [
  {
    slug: 'hope-academy',
    title: 'School Management Information & Analytics System',
    shortTitle: 'Hope Academy',
    client: 'Hope Academy',
    category: 'Software Engineering / Data Analytics / Education Technology',
    summary:
      'A desktop application that centralises academic administration, student records and daily workflows, then analyses the data to show how fee payment and grades relate.',
    technologies: ['Python', 'MySQL', 'Pandas', 'Matplotlib', 'SQL Data Analytics'],
    systemMap: {
      users: ['Administrators', 'Teachers', 'Students'],
      application: {
        name: 'Desktop application',
        modules: ['Student records', 'Attendance tracking', 'Report cards', 'Access control'],
      },
      database: 'MySQL database',
      analysis: 'Pandas & Matplotlib',
      outcome: 'Insights for school management',
    },
    problem:
      'A school runs on connected information: who is enrolled, who attended, what was paid and how each student performed. Hope Academy needed academic administration, record-keeping and operational workflows in one place, and a way for its leadership to learn from the data those activities produce.',
    objectives: [
      'Centralise academic administration, student records and operational workflows.',
      'Protect data integrity and control who can see and change each record.',
      'Automate report card generation and streamline attendance tracking.',
      'Give school management data-backed insight into fees and academic performance.',
    ],
    overview:
      'Administrators, teachers and students reach the desktop application through role-based access control. Everything they record is held in one relational MySQL database, which also feeds the analysis of academic and financial history.',
    features: [
      {
        title: 'Role-based access',
        description: 'Separate permissions for administrators, teachers and students.',
      },
      {
        title: 'Attendance tracking',
        description: 'Attendance is recorded in the same system as the rest of the student record.',
      },
      {
        title: 'Automated report cards',
        description: 'Report cards are generated from stored results.',
      },
      {
        title: 'Academic and financial analysis',
        description: 'Trends in fee payment timelines and student grade performance.',
      },
    ],
    contribution: [
      {
        title: 'Architecture and development',
        description: 'Designed and built the desktop application for managing academic and administrative processes.',
      },
      {
        title: 'Database design',
        description:
          'Modelled the relational MySQL database to maintain data integrity, support secure record access and enable efficient queries.',
      },
      {
        title: 'Data analysis',
        description:
          'Performed exploratory analysis on historical academic and financial data, and evaluated correlations between fee payment consistency and student outcomes.',
      },
      {
        title: 'Client engagement',
        description:
          'Demonstrated the system to school administration, gathered functional requirements and refined the interface and performance.',
      },
    ],
    status: {
      label: 'Refined for local deployment',
      description:
        'The system has been demonstrated to school administration, and its interface and performance were refined for local deployment.',
    },
  },
]
