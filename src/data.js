// All site content lives here so copy can be edited without touching layout.

export const roles = ['Tech Lead', 'Senior Full Stack Developer', 'Software Engineer'];

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

// Dates are [year, month(1-12)]; `end: null` means Present. Durations are computed, LinkedIn-style.
export const experience = [
  {
    company: 'Action Auto Sales & Finance LLC',
    mark: 'AA',
    type: 'Full-time',
    location: 'Orem, Utah, United States',
    mode: 'Remote',
    roles: [
      {
        title: 'Senior Full Stack Web Developer (Tech Lead)',
        start: [2026, 3],
        end: null,
        summary:
          'Lead the development team behind Suprah AI, a CRM platform built for auto dealerships. I own architecture and code review, security and role-based access, and ship releases across the web platform and its iPhone app.',
      },
      {
        title: 'Senior Full Stack Web Developer',
        start: [2026, 2],
        end: [2026, 3],
        summary:
          'Built core CRM modules end to end, from responsive interfaces to the APIs and cloud services behind them.',
      },
      {
        title: 'Full Stack Web Developer',
        start: [2025, 12],
        end: [2026, 2],
        summary:
          'Developed and maintained web applications that support automotive sales, financing and internal operations using Next.js, Node.js, TypeScript and AWS.',
      },
    ],
    skills: ['Next.js', 'Tailwind CSS', 'Node.js', 'TypeScript', 'AWS'],
  },
  {
    company: 'Ember',
    mark: 'EM',
    type: 'Contract',
    location: 'Melbourne, Victoria, Australia',
    mode: 'Remote',
    roles: [
      {
        title: 'Tech Lead - Full Stack Software Engineer',
        start: [2025, 12],
        end: [2026, 5],
        summary:
          'Led full-stack delivery on a remote contract, covering software project management and engineering for Fitout Manager.',
      },
    ],
    skills: ['Fitout Manager', 'Software Project Management'],
  },
  {
    company: 'National College of Science and Technology',
    mark: 'NC',
    type: null,
    location: 'Dasmariñas City, Cavite, Philippines',
    mode: 'On-site',
    roles: [
      {
        title: 'Engineering College Instructor',
        type: 'Full-time',
        start: [2025, 6],
        end: [2025, 11],
        summary:
          'Taught Computer Engineering courses and advised thesis groups through their capstone prototypes.',
      },
      {
        title: 'Engineering College Instructor',
        type: 'Part-time',
        start: [2024, 3],
        end: [2025, 6],
        summary:
          'Served as thesis adviser for Computer Engineering students and founded the Engineering Society and Alliance to build skills through hands-on collaboration.',
      },
    ],
    skills: ['Higher Education Teaching', 'Program Creation'],
  },
  {
    company: 'Manulife',
    mark: 'M',
    type: 'Full-time',
    location: 'Quezon City, National Capital Region, Philippines',
    mode: 'Hybrid',
    roles: [
      {
        title: 'Front-end Software Engineer',
        start: [2023, 11],
        end: [2025, 6],
        summary:
          'Worked on Manulife and John Hancock enterprise sites for U.S. Retirement. Built three retirement loan application microsites from scratch, managed content in Sitecore and AEM, and created responsive email templates integrated with Salesforce.',
      },
    ],
    skills: ['Adobe Experience Manager (AEM)', 'Sitecore', 'React', 'JavaScript'],
  },
  {
    company: 'Freelance | Self-Employed',
    mark: 'FS',
    type: 'Freelance',
    location: null,
    mode: 'Remote',
    roles: [
      {
        title: 'Full Stack Web Developer',
        start: [2022, 2],
        end: [2023, 10],
        summary:
          'Delivered end-to-end web applications for international clients: responsive front ends, REST APIs and containerised deployments.',
      },
      {
        title: 'MERN Stack Developer',
        start: [2021, 1],
        end: [2022, 2],
        summary: 'Built and shipped client websites on MongoDB, Express, React and Node.js.',
      },
    ],
    skills: ['MERN', 'Docker', 'Object-Oriented Programming (OOP)'],
  },
  {
    company: 'Your Virtual World | Your Virtual Workers',
    mark: 'YV',
    type: 'Full-time',
    location: 'Dasmariñas, Calabarzon, Philippines',
    mode: 'On-site',
    roles: [
      {
        title: 'IT Support',
        start: [2021, 6],
        end: [2023, 2],
        summary:
          'Resolved hardware, software and network issues for lead generators and agents, managed user accounts, and helped build website content on the MERN stack.',
      },
    ],
    skills: ['Troubleshooting', 'Computer Hardware'],
  },
];

export const education = [
  {
    school: 'National College of Science and Technology',
    detail: 'Bachelor of Science in Computer Engineering',
    note: 'Best Thesis Prototype award',
  },
  {
    school: 'Zuitt Coding Bootcamp',
    detail: 'JavaScript Full Stack course',
    note: 'High Honors, Best in Capstones, perfect grade',
  },
  {
    school: 'National College of Science and Technology',
    detail: 'Senior High School',
    note: 'High Honors; Editor-in-Chief of “The Nation Builder”',
  },
];

export const skills = [
  {
    title: 'Front end',
    blurb: 'Interfaces that stay fast and readable on every screen.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML & CSS', 'Bootstrap'],
  },
  {
    title: 'Back end',
    blurb: 'APIs, data models and the services that hold them up.',
    items: ['Node.js', 'Express', 'MongoDB', 'NoSQL', 'Java', 'C#', 'Python', 'PHP'],
  },
  {
    title: 'Cloud & delivery',
    blurb: 'Shipping, hosting and keeping things running.',
    items: ['AWS', 'Docker', 'Git', 'Postman', 'Security & RBAC'],
  },
  {
    title: 'Content platforms',
    blurb: 'Enterprise CMS and marketing stacks.',
    items: ['Sitecore', 'Adobe Experience Manager', 'Marketo', 'Salesforce email'],
  },
];

export const industries = [
  'Car dealerships', 'CRM', 'AI', 'Insurance', 'Healthcare',
  'Real estate', 'Retail', 'Logistics', 'Recruiting & staffing',
];

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/roque-jerico-turingan/' },
  { label: 'GitHub', href: 'https://github.com/devcatalyst07' },
  { label: 'Instagram', href: 'https://www.instagram.com/rjonclick.js/' },
  { label: 'Facebook', href: 'https://www.facebook.com/rjturingan.py/' },
];

export const email = 'roquejericoturingan@gmail.com';
