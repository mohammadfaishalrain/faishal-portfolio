export const profile = {
  name: 'Mohammad Faishal Rain',
  // Contact details are editable. Empty values are displayed as unconfigured.
  email: 'mohammadfaishal112@gmail.com',
  phone: '+9779708686670',
  location: 'Nepal',
  socials: {
    LinkedIn: 'https://www.linkedin.com/in/mohammadfaishalrain/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BmqkdikVPQyit%2Fp2PdWNFeg%3D%3D',
    GitHub: 'https://github.com/mohammadfaishalrain',
    Facebook: 'https://www.facebook.com/share/1ALyRi9UTZ/?mibextid=wwXIfr',
    Instagram: 'https://www.instagram.com/mohammadfaishalrain1?jplx=MWp0eXo2czF5M2hxZw%3D%3D&utm_source=qr',
    YouTube: 'https://youtube.com/@mohammadfaishalrain-07?si=GJMoJZVZXOh1VRbF',
    WhatsApp: 'https://wa.me/9779708686670',
  },
};

export const skills = [
  { name: 'Frontend', icon: 'layout', items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { name: 'Backend', icon: 'server', items: ['Node.js', 'Express.js', 'REST APIs', 'MVC', 'Middleware', 'Authentication', 'Routing'] },
  { name: 'JavaScript', icon: 'code', items: ['Callbacks', 'Promises', 'Async/Await', 'Chrome DevTools'] },
  { name: 'Database', icon: 'database', items: ['SQL', 'NoSQL'] },
  { name: 'Tools', icon: 'terminal', items: ['Git', 'GitHub', 'Docker'] },
  { name: 'Cloud & DevOps', icon: 'cloud', items: ['AWS', 'Azure', 'GCP', 'CI/CD', 'Kubernetes', 'Unit Testing', 'Caching'] },
];

export const projects = [
  {
    number: '01',
    title: 'Smart College Management System',
    description: 'A centralized platform for student records, attendance, courses, examinations, and college administration.',
    tags: ['React.js', 'Node.js', 'SQL'],
    type: 'college',
    status: 'Concept',
    github: '',
    demo: '',
  },
  {
    number: '02',
    title: 'College Placement & Internship Portal',
    description: 'A platform that connects students with internship and job opportunities, featuring applications, company profiles, and recruitment management.',
    tags: ['React.js', 'Express.js', 'NoSQL'],
    type: 'placement',
    status: 'Concept',
    github: '',
    demo: '',
  },
  {
    number: '03',
    title: 'Job Finder for Unskilled & Semi-Skilled Workers',
    description: 'A mobile job-finding platform designed for workers in Nepal, connecting worker profiles and preferences with employers and job opportunities. Includes a web-based admin dashboard.',
    tags: ['Flutter', 'Dart', 'Firebase', 'React'],
    type: 'placement',
    status: 'Active development',
    github: 'https://github.com/mohammadfaishalrain/mohammadfaishalrain--Job-Finder-Mobile-Application-for-Unskilled-and-Semi-Skilled-Workers',
    demo: '',
  },
];
