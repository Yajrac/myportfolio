import photo from '../assets/images/profile.webp';

export const profile = {
  name: 'Arjay Caber',
  role: 'Full-Stack Developer',
  photo: { src: photo, width: 800, height: 800, alt: 'Arjay Caber wearing a black suit and tie' },
  summary:
    'I build web and mobile systems that help local offices replace paper records with tools people can actually use.',
  about: [
    'My work focuses on information systems for local government services: water billing, voter registration and job placement in Pio Duran, Albay.',
    'I work across the whole system, from the database and API to the admin screens, the mobile app and the connected hardware.',
  ],
  // The file is public/resume.pdf. Set this to null to hide the button.
  resume: '/resume.pdf',
};

// Optional fields, shown only when filled in: parent (the larger organization), period, tasks (a list of what you did).
export const experience = [
  {
    icon: 'office',
    role: 'Intern (off-campus OJT)',
    organization: 'Municipal Disaster Risk Reduction and Management Office (MDRRMO)',
    parent: 'Local Government Unit of Pio Duran, Albay',
    period: null,
    tasks: [],
  },
  {
    icon: 'college',
    role: 'Intern (in-campus OJT)',
    organization: 'Southern Luzon Technological College Foundation Pio Duran Inc.',
    period: null,
    tasks: [],
  },
];

// Newest first. Icons: college, highSchool, elementary. Optional fields, shown only when filled in: program, period.
export const education = [
  {
    icon: 'college',
    level: 'College',
    school: 'Southern Luzon Technological College Foundation Pio Duran Inc.',
    program: 'Bachelor of Science in Computer Science',
    period: '4th year, expected graduation 2027',
  },
  { icon: 'highSchool', level: 'Junior and senior high school', school: 'Pioduran National High School', period: null },
  { icon: 'elementary', level: 'Elementary', school: 'Binodegahan Elementary School', period: null },
];

// Optional field, shown only when filled in: period.
export const certifications = [
  { icon: 'certificate', title: 'Computer Systems Servicing NC II', issuer: 'TESDA National Certificate', period: null },
];

// Icons: email, phone, location, link. Optional fields: href, copyLabel (shows a copy button).
export const contacts = [
  {
    icon: 'email',
    label: 'Email',
    text: 'arjaycletecaber@gmail.com',
    href: 'mailto:arjaycletecaber@gmail.com',
    copyLabel: 'Copy email',
  },
  { icon: 'phone', label: 'Phone', text: '0985 904 6216', href: 'tel:+639859046216' },
  { icon: 'location', label: 'Location', text: 'Pio Duran, Albay, Philippines' },
  // { icon: 'link', label: 'GitHub', text: 'github.com/username', href: 'https://github.com/username' },
];

// Paste your Formspree form address here to send messages directly from the site,
// for example 'https://formspree.io/f/abcdwxyz'.
// While this is null, the form opens the visitor's email app instead.
export const formEndpoint = null;
