import type { Project } from '../types';
import xiaoleeAgentImg from '../assets/xiaolee-agent.webp';
import xiaoleeLandingImg from '../assets/xiaolee-landing.webp';
import jurisenseImg from '../assets/jurisense.webp';
import xiaoleeMobileImg from '../assets/xiaolee-mobile.webp';
import chegaJuntoImg from '../assets/chegajunto.webp';
import trackfund3Img from '../assets/trackfund3.webp';
import chainplayImg from '../assets/chainplay.webp';
import xiaoleeMobileVideo from '../assets/xiaolee-mobile.mp4';
import xiaoleeMobilePoster from '../assets/xiaolee-mobile-poster.webp';
import chaintaxImg from '../assets/chaintax.webp';

export type ProjectStatic = Omit<Project, 'tag' | 'title' | 'desc'>;

/** Non-text fields only — tag/title/desc are translated, see i18n/content.ts. */
export const projectsStatic: ProjectStatic[] = [
  {
    tagBg: '#617A55',
    stack: ['Next.js', 'TypeScript', 'Tailwind'],
    url: 'https://xiaolee-frontend-production.up.railway.app/',
    mockBg: 'linear-gradient(135deg,#1D2B22,#354F3A)',
    emoji: '💬',
    image: xiaoleeAgentImg,
  },
  {
    tagBg: '#354F3A',
    stack: ['Next.js', 'Framer Motion', 'CSS'],
    url: 'https://xiaolee-landing-production.up.railway.app/',
    mockBg: 'linear-gradient(135deg,#354F3A,#617A55)',
    emoji: '🚀',
    image: xiaoleeLandingImg,
  },
  {
    tagBg: '#55483A',
    stack: ['React', 'TypeScript', 'Tailwind'],
    url: 'https://jurisense-frontend-36pu.onrender.com/',
    mockBg: 'linear-gradient(135deg,#101510,#354F3A)',
    emoji: '⚖️',
    image: jurisenseImg,
  },
  {
    tagBg: '#617A55',
    stack: ['React Native', 'TypeScript'],
    url: 'https://xiaolee-landing-production.up.railway.app/',
    mockBg: 'linear-gradient(135deg,#1D2B22,#617A55)',
    emoji: '📱',
    image: xiaoleeMobileImg,
    featured: 'frontend',
    video: { src: xiaoleeMobileVideo, poster: xiaoleeMobilePoster },
  },
  {
    tagBg: '#7C3AED',
    stack: ['React Native', 'React', 'TypeScript'],
    url: 'https://chegajunto.app',
    mockBg: 'linear-gradient(135deg,#2A1B4D,#7C3AED)',
    emoji: '🚗',
    image: chegaJuntoImg,
  },
  {
    tagBg: '#354F3A',
    stack: ['TypeScript', 'Walrus', 'SQLite'],
    url: 'https://github.com/Astreus-J/recall',
    mockBg: 'linear-gradient(135deg,#101510,#354F3A)',
    emoji: '🧠',
    isRepo: true,
  },
  {
    tagBg: '#22A45D',
    stack: ['TypeScript', 'Backend'],
    url: 'https://trackfund3.com/',
    mockBg: 'linear-gradient(135deg,#0B0F0C,#1F6B3E)',
    emoji: '🎵',
    image: trackfund3Img,
    featured: 'backend',
  },
  {
    tagBg: '#84CC16',
    stack: ['React', 'TypeScript', 'Solana', 'Rust'],
    url: 'https://github.com/ParaDevs-Brasil/Chainplay',
    mockBg: 'linear-gradient(135deg,#0B0F0C,#3F5F12)',
    emoji: '⚽',
    image: chainplayImg,
    featured: 'frontend',
    isRepo: true,
  },
  {
    tagBg: '#D6B25C',
    stack: ['React Native', 'Expo', 'TypeScript', 'Go', 'Solana'],
    url: 'https://chaintax-site.vercel.app/',
    mockBg: 'linear-gradient(135deg,#0F1F1A,#1F3D30)',
    emoji: '🧾',
    image: chaintaxImg,
  },
];
