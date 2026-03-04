import { Service, Project, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Custom portfolio, business, and e-commerce websites built with modern frameworks like React and Next.js.',
    icon: 'Globe',
    category: 'web'
  },
  {
    id: 'app-dev',
    title: 'App Development',
    description: 'High-performance Android and Web applications with intuitive admin dashboards and seamless user experiences.',
    icon: 'Smartphone',
    category: 'app'
  },
  {
    id: 'tech-projects',
    title: 'Technical Projects',
    description: 'Specialized Machine Learning, AI-based applications, and final year student projects with full documentation.',
    icon: 'Cpu',
    category: 'tech'
  },
  {
    id: 'non-tech',
    title: 'Non-Technical Solutions',
    description: 'Professional research documentation, PPT creation, and business presentations tailored to your needs.',
    icon: 'FileText',
    category: 'non-tech'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Loan Prediction ML System',
    description: 'An AI-powered system that predicts loan eligibility based on user financial data with 95% accuracy.',
    image: 'https://picsum.photos/seed/loan/800/600',
    tags: ['Python', 'Scikit-Learn', 'Flask'],
    category: 'Technical'
  },
  {
    id: '2',
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with real-time inventory management and secure payment integration.',
    image: 'https://picsum.photos/seed/shop/800/600',
    tags: ['React', 'Node.js', 'MongoDB'],
    category: 'Web'
  },
  {
    id: '3',
    title: 'Hospital Management App',
    description: 'Streamlined patient records and appointment scheduling for modern healthcare facilities.',
    image: 'https://picsum.photos/seed/hospital/800/600',
    tags: ['React Native', 'Firebase'],
    category: 'App'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechStart Inc.',
    content: 'Nexus delivered our platform ahead of schedule with exceptional quality. Their technical expertise is unmatched.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: '2',
    name: 'David Chen',
    role: 'Founder',
    company: 'EduLearn',
    content: 'The student project they helped me with was outstanding. The documentation was thorough and the code was clean.',
    avatar: 'https://i.pravatar.cc/150?u=david'
  }
];
