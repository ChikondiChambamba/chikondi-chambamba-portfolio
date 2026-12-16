export type Role = {
  organisation: string
  position: string
  period: string
  focus: string
  groups: { title?: string; items: string[] }[]
}

/** The current role is shown with its own layout; the rest follow it on the timeline. */
export const currentRole: Role & { workflow: { stage: string; output: string }[] } = {
  organisation: 'Malawi Revenue Authority',
  position: 'Customer Support / Systems Analyst Intern',
  period: 'June 2026 – Present',
  focus: 'Requirements engineering, process optimisation, systems integration and software quality assurance.',
  workflow: [
    { stage: 'Gather', output: 'Functional requirements' },
    { stage: 'Specify', output: 'SRS and UML diagrams' },
    { stage: 'Integrate', output: 'Data mapping and REST API structures' },
    { stage: 'Test', output: 'SIT, UAT and test scripts' },
    { stage: 'Hand over', output: 'User guides and onboarding' },
  ],
  groups: [
    {
      title: 'Systems analysis',
      items: [
        'Gathered functional requirements and translated them into technical workflows.',
        'Developed Software Requirements Specification (SRS) documents and UML diagrams to communicate business requirements to software development teams.',
        'Analysed system integration requirements, defining data mapping protocols and RESTful API structures for third-party hardware and software.',
        'Evaluated manual business processes and designed streamlined digital workflows.',
        'Coordinated User Acceptance Testing (UAT) and System Integration Testing (SIT), and prepared the test scripts.',
        'Authored technical documentation, user guides and API specifications, and supported the onboarding of end users and technical support staff.',
      ],
    },
    {
      title: 'Customer support',
      items: [
        'Configured network printers for office staff.',
        'Assigned static IP addresses to resolve intermittent connection drops caused by dynamic IP changes.',
      ],
    },
  ],
}

export const earlierRoles: Role[] = [
  {
    organisation: 'Electricity Supply Corporation of Malawi (ESCOM)',
    position: 'ICT Intern',
    period: 'July 2024 – November 2024',
    focus: 'IT infrastructure, systems administration and technical support',
    groups: [
      {
        items: [
          'Provided first-line IT support to internal staff, troubleshooting hardware and software.',
          'Configured RAID, Hyper-V virtualisation and iSCSI Target Servers, with exposure to hyper-converged infrastructure.',
          'Maintained office electronics and network equipment, and installed and configured workstations.',
          'Tested remote support connectivity across public and private networks.',
          'Documented technical faults and resolutions with the engineering team.',
        ],
      },
    ],
  },
  {
    organisation: 'Blantyre Water Board',
    position: 'Electrical Technician Assistant Intern',
    period: 'December 2024 – February 2025',
    focus: 'Electronics and electrical engineering',
    groups: [
      {
        items: [
          'Assisted senior technicians with the maintenance and repair of electrical instrumentation.',
          'Conducted diagnostic tests on electronic components and office equipment, resolving circuit faults under supervision.',
          'Supported equipment inventory management and followed safety standards during repairs.',
        ],
      },
    ],
  },
]

export const education = [
  {
    title: 'Bachelor of Engineering in Electronics and Computer Engineering (Honours)',
    provider: 'University of Malawi – The Polytechnic',
    detail: '2021 – 2025',
  },
  {
    title: 'Python for Data Science and Machine Learning Bootcamp',
    provider: 'Udemy certificate of completion',
    detail: 'July 2026, 25 hours',
  },
]
