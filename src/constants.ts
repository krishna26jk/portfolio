import { Briefcase, Code2, Cpu, Database, Figma, GitBranch, Layout, MessageSquare, Monitor, Search, Server, Terminal } from 'lucide-react';
import { Achievement, Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'ai-study-assistant',
    title: 'AI Study Assistant & Career Coach',
    description: 'An all-in-one intelligent platform featuring a multi-mode AI assistant for document-based study, automated resume analysis, and real-time mock interview coaching.',
    tags: ['Gemini API', 'NLP', 'RAG', 'Ollama'],
    category: 'Integrated',
    metrics: [
      { label: 'Context Limit', value: '200MB/PDF' },
      { label: 'Response Time', value: '~2s' },
      { label: 'Accuracy', value: 'High' }
    ],
    image: '/assets/images/AI_Assi.png',
    github: 'https://github.com/krishna26jk/AI-Study-Assistant'
  },
  {
    id: 'Digital Time Community Bank',
    title: 'Digital Time Community Bank',
    description: 'A community-driven time-banking platform that enables members to exchange skills and services using time as currency. The system features a secure ledger, skill-based matching, and transparent transaction tracking.',
    tags: ['Python', 'React', 'Hackathon winning project', 'Recommendation engine'],
    category: 'Integrated',
    metrics: [
      { label: 'Accuracy', value: '96.2%' },
      { label: 'Latency', value: '<50ms' }
    ],
    image: '/assets/images/time_bank2.png',
    github: 'https://github.com/krishna26jk/time-bank-application'
  },
  
  {
    id: 'Algo_trading',
    title: 'Algorithmic Trading Platform',
    description: 'Real-time financial tracking with smooth data visualization with lightening fast call and put',
    tags: ['TradingView', 'Matplotlib','Ngrok','Zerodha'],
    category: 'Ongoing',
    image: '/assets/images/alog_trading2.jpg',
    imageClassName: 'scale-[0.85] group-hover:scale-90',
    github: 'https://github.com/krishna26jk'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Python', level: 95, category: 'Programming' },
  { name: 'C Language', level: 85, category: 'Programming' },
  { name: 'Machine Learning', level: 90, category: 'Machine Learning' },
  { name: 'NLP & Deep Learning', level: 85, category: 'Machine Learning' },
  { name: 'Computer Vision', level: 80, category: 'Machine Learning' },
  { name: 'Full-Stack Web', level: 90, category: 'Web Development' },
  { name: 'Flask / Streamlit', level: 85, category: 'Web Development' },
  { name: 'Git & GitHub', level: 90, category: 'Tools' }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'SA-HACKATHON \'26 Winner',
    description: 'Developed a "Smart Automation & Sustainable Cities" system to optimize urban resource management using ML.',
    tech: ['Python', 'YOLOv8', 'Flask'],
    outcome: '1st Prize / Grand Winner (₹10,000)',
    image: '/assets/images/SA_hackathon.jpeg'
  },
  {
    title: 'Prathyusha Hackathon 2025',
    description: 'Engineered a real-time predictive analytics tool for industrial efficiency during the intensive 24h challenge.',
    tech: ['BERT', 'Scikit-Learn', 'React'],
    outcome: '2nd Prize Winner (₹10,000)',
    image: '/assets/images/prathyusha.jpeg'
  },
  {
    title: 'Hexaware S.A. Tech-Sprint',
    description: 'Built a multi-modal AI interface for automated document processing and verification.',
    tech: ['Gemini API', 'FastAPI', 'Tailwind'],
    outcome: 'Finalist / Innovation Award',
    image: '/assets/images/meenakshi.jpeg'
  }
];
