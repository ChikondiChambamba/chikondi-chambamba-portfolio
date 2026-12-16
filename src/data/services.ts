import { ChartLine, CodeXml, Database, Globe, Server, Workflow, type LucideIcon } from 'lucide-react'

export const services: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Systems Analysis',
    description:
      'Requirements gathering, process modelling, SRS documents and UML diagrams that give developers and stakeholders one shared picture.',
    icon: Workflow,
  },
  {
    title: 'Software Development',
    description:
      'Custom applications built around how an organisation actually works, from the first requirement to local deployment.',
    icon: CodeXml,
  },
  {
    title: 'Web Development',
    description:
      'Responsive websites and web applications with HTML, CSS, JavaScript, Node.js and Express.js.',
    icon: Globe,
  },
  {
    title: 'Database Management',
    description:
      'Relational database design, SQL development and data organisation with integrity and controlled access in mind.',
    icon: Database,
  },
  {
    title: 'Data Analytics',
    description:
      'Exploratory analysis of operational data using Python, SQL and KNIME, presented so it can inform decisions.',
    icon: ChartLine,
  },
  {
    title: 'IT Infrastructure & Support',
    description:
      'Workstation and server setup, virtualisation, storage, network configuration and first-line technical support.',
    icon: Server,
  },
]
