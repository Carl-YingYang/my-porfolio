/**
 * Single source of truth for portfolio content shown in the UI.
 * The chatbot knowledge base lives in api/knowledge.ts (server-side).
 */

import apMatrixPreview from '../assets/projects/ap-matrix.webp';
import lexSimpleVideo from '../assets/projects/LEXSIMPLE-vid.mp4';
import practicumPortalScreenshot from '../assets/projects/practicum-portal-live.webp';
import tiktokVideo from '../assets/tiktok/TTvid-6.mp4';

export const profile = {
  name: 'Carl Micky T. Nieva',
  displayName: 'Carl Micky Nieva',
  role: 'Computer Science Student | Applied AI & Full-Stack Development',
  tagline:
    'Building practical software at the intersection of applied AI, full-stack development, and real-world workflows.',
  intro:
    'Computer Science student with hands-on experience developing full-stack applications for business workflows, internal management systems, and AI-assisted document processing. Interested in building practical software solutions through applied AI, OCR, RAG, and modern web development.',
  email: 'carlmickynieva@gmail.com',
  location: 'Santa Maria, Bulacan, Philippines',
  availability: 'Open to relevant opportunities',
  heroLabels: ['Applied AI', 'OCR', 'RAG', 'Full-Stack'],
} as const;

export const education = {
  institution: 'Immaculate Conception I – College of Arts and Technology',
  degree: 'Bachelor of Science in Computer Science',
  graduation: 'Expected May 2027',
  location: 'Santa Maria, Bulacan, Philippines',
} as const;

export const aboutCopy = {
  paragraphs: [
    'I am a Computer Science student focused on applied AI and full-stack development. My work involves building applications that simplify real-world workflows — from internal office management systems to AI-assisted document processing and legal literacy tools.',
    'I am particularly interested in how software and AI can make complicated processes easier to understand and use.',
  ],
  interests: [
    'Applied AI development',
    'AI application integration',
    'AI evaluation and response assessment',
    'Software testing and quality assurance',
    'Full-stack application development',
    'Business workflow and internal system development',
  ],
} as const;

export type Experience = {
  id: string;
  organization: string;
  role: string;
  badge: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
  links?: { label: string; href: string }[];
  preview?: {
    src: string;
    alt: string;
  };
};

export const experience: Experience[] = [
  {
    id: 'de-leon-law-office',
    organization: 'De Leon Law Office OPC',
    role: 'Front Desk & System Development Intern',
    badge: 'Practicum Internship · 250 hours',
    period: 'June 2026 – July 2026',
    location: 'Santa Maria, Bulacan',
    summary:
      'Contributed to the development and restructuring of an internal management system covering client records, case tracking, notarial documentation, and staff communication.',
    highlights: [
      'Developed system modules using Laravel 12, React, Inertia.js, and MySQL alongside the existing team.',
      'Implemented file-reference-based storage for locally maintained documents.',
      'Integrated Tesseract.js OCR to extract text from scanned documents and populate database fields.',
      'Worked on PDF and DOCX document generation using jsPDF and PHPWord.',
      'Developed FirmChat capabilities for real-time messaging, replies, message editing and deletion, and file attachments.',
      'Helped integrate Google Docs for collaborative document drafting.',
      'Assisted with frontline client communications, civil case documentation, and digitization of notarial records for court submission.',
    ],
    tech: [
      'Laravel 12',
      'React',
      'Inertia.js',
      'MySQL',
      'Tesseract.js OCR',
      'jsPDF',
      'PHPWord',
      'Google Docs',
    ],
  },
  {
    id: 'ap-clothing-line',
    organization: 'A&P Clothing Line',
    role: 'Full-Stack Developer',
    badge: 'Client Project',
    period: 'March 2026 – April 2026',
    location: 'Guiguinto, Bulacan',
    summary:
      'Collaborated with the business owner to digitize manual tailoring workflows into a web-based booking platform.',
    highlights: [
      'Developed a system supporting bulk tailoring service requests and client coordination.',
      'Built a React (Vite) frontend for the booking experience.',
      'Integrated a Python backend hosted on Hugging Face.',
      'Integrated a Retrieval-Augmented Generation (RAG) assistant to guide customers through the booking process.',
      'Deployed the frontend using Vercel.',
    ],
    tech: ['React (Vite)', 'Python', 'Hugging Face', 'RAG', 'Vercel'],
    links: [
      { label: 'Live website', href: 'https://ap-matrix-clothing-line.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Carl-YingYang/A-P-Matrix-Clothing-Line' },
    ],
    preview: {
      src: apMatrixPreview,
      alt: 'A&P Matrix Clothing Line booking platform homepage',
    },
  },
];

export type Project = {
  id: string;
  name: string;
  category: string;
  status?: string;
  role: string;
  problem: string;
  description: string;
  keyPoints: string[];
  tech: string[];
  github: string;
  live?: string;
  note?: string;
  media?: { type: 'video' | 'image'; src: string; alt: string };
};

export const projects: Project[] = [
  {
    id: 'lex-simple',
    name: 'Lex-Simple',
    category: 'Thesis Project',
    role: 'Full-Stack Application Developer',
    problem:
      'Complex contract language is difficult for many Filipinos to read and understand, which makes it easy to miss important or unusual provisions before signing.',
    description:
      'A mobile-first legal literacy application designed to simplify complex contract language into understandable Filipino/Taglish.',
    keyPoints: [
      'Google ML Kit OCR for extracting text from physical documents.',
      'Retrieval-Augmented Generation (RAG) using Philippine legal references.',
      'Context-aware explanations of contract provisions.',
      'Rule-based detection of potentially risky or complex clauses.',
      'Filipino/Taglish simplification of difficult legal language.',
    ],
    tech: ['React Native', 'Python', 'Google ML Kit OCR', 'RAG', 'Rule-based detection'],
    github: 'https://github.com/Carl-YingYang/The-Lex-Simple',
    note: 'Lex-Simple is a legal literacy and document-understanding support tool. It is not a replacement for lawyers and does not provide definitive legal advice.',
    media: {
      type: 'video',
      src: lexSimpleVideo,
      alt: 'Lex-Simple demonstration video showing document scanning and AI-assisted contract explanation',
    },
  },
  {
    id: 'practicum-portal',
    name: 'Practicum Portal',
    category: 'Independent Project',
    status: 'MVP in Development',
    role: 'Full-Stack Developer',
    problem:
      'Practicum requirements are usually scattered across Word files, PDFs, Messenger threads, and email — making it hard for students, supervisors, and coordinators to stay in sync.',
    description:
      'A centralized practicum management platform designed to organize internship workflows between students, company supervisors, and academic coordinators.',
    keyPoints: [
      'Dedicated workspaces for students, supervisors, and coordinators.',
      'Journal submission and review.',
      'Supervisor evaluations.',
      'Attendance monitoring.',
      'Practicum reporting workflows.',
      'Integration with tools such as Google Docs, Jibble, and Google Forms.',
    ],
    tech: ['Next.js', 'TypeScript', 'Prisma', 'SQLite', 'Tailwind CSS', 'Google Docs / Jibble / Forms'],
    github: 'https://github.com/Carl-YingYang/Practicum-Portal',
    live: 'https://practicum-portal.vercel.app/',
    note: 'Some integrations and workflows are still under development alongside the MVP.',
    media: {
      type: 'image',
      src: practicumPortalScreenshot,
      alt: 'Practicum Portal sign-in page with role-based demo accounts',
    },
  },
];

export const skills = [
  {
    category: 'Programming Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'C#'],
  },
  {
    category: 'Frontend & Mobile Development',
    items: ['React', 'React Native', 'Next.js', 'Expo', 'Tailwind CSS', 'Laravel Inertia.js integration'],
  },
  {
    category: 'Backend & Databases',
    items: ['FastAPI', 'Laravel', 'MySQL', 'SQLite', 'Prisma', 'Inertia.js'],
  },
  {
    category: 'Applied AI & Document Processing',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'Optical Character Recognition (OCR)',
      'Tesseract.js',
      'Google ML Kit',
      'API Integration',
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      'Git',
      'GitHub',
      'Vercel',
      'Hugging Face',
      'n8n',
      'Make.com',
      'XAMPP',
      'Android Studio',
      'PyCharm',
    ],
  },
] as const;

export const contentCreation = {
  platform: 'TikTok',
  handle: '@carlmickynieva',
  url: 'https://www.tiktok.com/@carlmickynieva',
  tool: 'CapCut',
  description:
    'I create short-form educational content focused on technology careers and AI learning — breaking down concepts into clear, practical videos produced and edited with CapCut.',
  video: {
    src: tiktokVideo,
    alt: 'Sample educational TikTok video about AI',
  },
} as const;

export const socials = {
  email: 'carlmickynieva@gmail.com',
  linkedin: 'https://www.linkedin.com/in/carl-micky-nieva-700027ac/',
  github: 'https://github.com/Carl-YingYang',
  tiktok: 'https://www.tiktok.com/@carlmickynieva',
} as const;

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const;
