export const site = {
  name: 'Chikondi Chambamba',
  roles: ['Systems Analyst', 'Electronics & Computer Engineer', 'Software Developer'],
  intro:
    'I turn business requirements into clear specifications and working software, backed by hands-on experience with enterprise ICT, databases and infrastructure.',
  location: 'Malawi',
  email: 'chikondichambamba@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chikondi-chambamba',

  /** Add a profile URL to show GitHub in the contact section and footer. */
  github: null as string | null,

  /**
   * Put the final PDF in /public and set this to its file name, e.g.
   * 'Chikondi-Chambamba-CV.pdf'. While null, the button requests the CV by
   * email. Remove the referees page from the PDF before publishing it.
   */
  cvFile: null as string | null,

  /**
   * Set VITE_SHOW_PHONE=true to publish. Otherwise the numbers are left out of the
   * build. Keep import.meta.env written out in full here: aliasing it makes Vite
   * embed every setting, hidden numbers included.
   */
  phones:
    import.meta.env.VITE_SHOW_PHONE === 'true'
      ? String(import.meta.env.VITE_PHONE_NUMBERS ?? '').split(',').map((n) => n.trim()).filter(Boolean)
      : [],
}

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export const about = {
  paragraphs: [
    'I am an Electronics and Computer Engineering graduate with a strong professional interest in systems analysis, software development and data-driven technology solutions.',
    'My experience spans enterprise ICT support, requirements engineering, database management and software development. I have translated business requirements into technical specifications, modelled system workflows, documented API integrations, coordinated software testing and supported enterprise IT infrastructure.',
    'I am particularly interested in systems that improve operational efficiency, strengthen data integrity and solve practical organisational challenges, and I keep building my skills in software engineering, data analytics and intelligent systems.',
  ],
  facts: [
    { label: 'Name', value: 'Chikondi Chambamba' },
    { label: 'Current role', value: 'Customer Support / Systems Analyst Intern, Malawi Revenue Authority' },
    { label: 'Qualification', value: 'BEng (Honours), Electronics and Computer Engineering' },
    { label: 'Training', value: 'Python for Data Science and Machine Learning Bootcamp, Udemy' },
    { label: 'Interests', value: 'Systems analysis, software development, data analytics' },
    { label: 'Location', value: 'Malawi' },
  ],
}
