/**
 * Single source of truth for portfolio content shown in the UI.
 * The chatbot knowledge base lives in api/knowledge.ts (server-side).
 *
 * Content canonical sources: 2026 implementation brief + verified
 * Practicum Portal `fix/accounts-and-forms` branch (Next.js 16, React 19,
 * Tailwind v4, Prisma 6, Supabase PostgreSQL, Supabase Storage, docx).
 */

import apMatrixPreview from '../assets/projects/ap-matrix.webp';
import lexSimpleVideo from '../assets/projects/LEXSIMPLE-vid.mp4';
import practicumPortalScreenshot from '../assets/projects/practicum-portal-live.webp';
import tiktokVideo from '../assets/tiktok/TTvid-6.mp4';

export const profile = {
  name: 'Carl Micky T. Nieva',
  displayName: 'Carl Micky Nieva',
  role: 'Computer Science Student | Applied AI & Full-Stack Development',
  intro:
    'Computer Science student focused on Applied AI and Full-Stack Development. I build practical applications for real-world workflows — document processing, internal systems, and AI-assisted tools.',
  email: 'carlmickynieva@gmail.com',
  location: 'Santa Maria, Bulacan, Philippines',
  availability: 'Open to relevant opportunities',
} as const;

export const education = {
  institution: 'Immaculate Conception I – College of Arts and Technology',
  degree: 'Bachelor of Science in Computer Science',
  graduation: 'Expected May 2027',
  location: 'Santa Maria, Bulacan, Philippines',
} as const;

export const aboutCopy = {
  paragraphs: [
    'I am a Computer Science student at Immaculate Conception I – College of Arts and Technology, expected to graduate in May 2027. I build full-stack applications for real-world workflows — internal management systems, booking platforms, and AI-assisted document tools.',
    'Most of my recent work combines web development with applied AI: OCR pipelines that turn scanned documents into structured data, and RAG assistants that make complex information easier to understand and act on.',
  ],
} as const;

export type Experience = {
  id: string;
  organization: string;
  role: string;
  type: string;
  typeNote: string;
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
    type: 'Practicum Internship',
    typeNote: '250 hours · completed',
    period: 'June 2026 – July 2026',
    location: 'Santa Maria, Bulacan',
    summary:
      'Collaborative practicum work on a law firm’s internal management system — contributing to system modules while assisting with frontline client communication and document digitization.',
    highlights: [
      'Contributed to internal system modules for client records, case tracking, notarial documents, and staff communication — built with Laravel 12, React, Inertia.js, and MySQL alongside the existing team.',
      'Worked on Tesseract.js OCR to extract text from scanned documents into database fields, plus PDF/DOCX generation with jsPDF and PHPWord.',
      'Built FirmChat messaging features (real-time replies, editing, deletion, file attachments) and helped integrate Google Docs for collaborative drafting.',
    ],
    tech: ['Laravel 12', 'React', 'Inertia.js', 'MySQL', 'Tesseract.js OCR', 'jsPDF', 'PHPWord'],
  },
  {
    id: 'ap-clothing-line',
    organization: 'A&P Clothing Line',
    role: 'Full-Stack Developer',
    type: 'Client Project',
    typeNote: 'Tailoring business · Guiguinto, Bulacan',
    period: 'March 2026 – April 2026',
    location: 'Guiguinto, Bulacan',
    summary:
      'Worked directly with the business owner to digitize manual tailoring workflows into a web-based booking platform for bulk requests and client coordination.',
    highlights: [
      'Digitized manual tailoring workflows into a web-based booking platform, working directly with the business owner.',
      'Built the React (Vite) frontend with a Python backend hosted on Hugging Face, supporting bulk tailoring requests and client coordination.',
      'Integrated a RAG-powered assistant that guides customers through the booking process, and deployed the frontend on Vercel.',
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
  period: string;
  status?: string;
  role: string;
  problem: string;
  description: string;
  keyPoints: string[];
  tech: string[];
  github: string;
  live?: string;
  portfolio?: string;
  note?: string;
  mediaCaption?: string;
  media: { type: 'video' | 'image'; src: string; alt: string };
};

export const projects: Project[] = [
  {
    id: 'lex-simple',
    name: 'Lex-Simple',
    category: 'Thesis Project',
    period: 'February 2026 – November 2026',
    role: 'Full-Stack Application Developer',
    problem:
      'Complex contract language is difficult for many Filipinos to read and understand, which makes it easy to miss important or unusual provisions before signing.',
    description:
      'A mobile-first legal literacy application that helps users understand complex legal contracts through Filipino/Taglish explanations.',
    keyPoints: [
      'Google ML Kit OCR for extracting text from physical documents.',
      'RAG grounded in Philippine legal references.',
      'Context-aware explanations of contract provisions.',
      'Rule-based detection of potentially risky or complex clauses.',
    ],
    tech: ['React Native', 'Python', 'Google ML Kit OCR', 'RAG'],
    github: 'https://github.com/Carl-YingYang/The-Lex-Simple',
    portfolio: 'https://lex-simple-porfolio.vercel.app/',
    note:
      'Lex-Simple is a legal literacy and document-understanding support tool. It is not a replacement for lawyers and does not provide definitive legal advice.',
    mediaCaption: 'Demonstration — document scanning and contract explanation. Press play to watch.',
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
    period: 'July 2026 – Present',
    status: 'In Development',
    role: 'Full-Stack Developer',
    problem:
      'Practicum requirements are usually scattered across Word files, PDFs, Messenger threads, and email — making it hard for students, supervisors, and coordinators to stay in sync.',
    description:
      'A centralized practicum management platform that organizes workflows between students, company supervisors, and academic coordinators.',
    keyPoints: [
      'Separate role-based workspaces for students, supervisors, and coordinators.',
      'Account management and account activation workflows.',
      'Student journals and attendance / time tracking.',
      'Supervisor evaluations and journal review workflows.',
      'Form creation, assignments, and submissions.',
      'Coordinator administration with DOCX practicum report export.',
    ],
    tech: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Prisma 6',
      'Supabase PostgreSQL',
      'Supabase Storage',
      'docx',
    ],
    github: 'https://github.com/Carl-YingYang/Practicum-Portal/tree/fix/accounts-and-forms',
    live: 'https://practicum-portal.vercel.app/',
    note:
      'Still in development — the live deployment reflects work in progress, not a finished product.',
    mediaCaption: 'Current sign-in screen with role-based accounts.',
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
    category: 'Frontend & Mobile',
    items: ['React', 'React Native', 'Next.js', 'Expo', 'Tailwind CSS', 'Inertia.js'],
  },
  {
    category: 'Backend & Databases',
    items: ['Laravel', 'FastAPI', 'Prisma', 'MySQL', 'Supabase PostgreSQL'],
  },
  {
    category: 'Applied AI & Document Processing',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'OCR — Tesseract.js & Google ML Kit',
      'Document generation — jsPDF, PHPWord, docx',
      'API integration',
    ],
  },
  {
    category: 'Developer Tools',
    items: ['Git', 'GitHub', 'Vercel', 'Hugging Face', 'n8n', 'Make.com', 'Android Studio', 'PyCharm'],
  },
] as const;

export const contentCreation = {
  platform: 'TikTok',
  handle: '@carlmickynieva',
  url: 'https://www.tiktok.com/@carlmickynieva',
  tool: 'CapCut',
  description:
    'Short-form educational content about technology careers and AI learning — a secondary activity alongside software development.',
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
