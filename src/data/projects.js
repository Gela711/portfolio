import portfolio1 from '../assets/images/portfolio/1.jpg'
import portfolio2 from '../assets/images/portfolio/2.jpg'
import portfolio3 from '../assets/images/portfolio/3.jpg'
import portfolio4 from '../assets/images/portfolio/4.jpg'
import portfolio5 from '../assets/images/portfolio/5.jpg'
import portfolio6 from '../assets/images/portfolio/6.jpg'
import forumImage from '../assets/images/projects/evangadi-forum.png'
import chatGptImage from '../assets/images/projects/chatgpt-clone.jpg'
import netflixImage from '../assets/images/projects/netflix-clone.jpg'

const legacyDescription =
  'Original template portfolio entry retained; project details are not verified.'

export const projects = [
  {
    title: 'AI-Powered Evangadi Forum',
    description:
      'A community forum with a searchable question feed, knowledge base, and an AI-powered similarity-search workflow.',
    technologies: [
      'React',
      'Vite',
      'Node.js',
      'Express',
      'MySQL',
      'Google GenAI',
      'Axios',
      'React Router',
    ],
    repositoryUrl: 'http://github.com/Gela711/Evangadi-Forum',
    liveUrl: 'https://frontend-ashy-zeta-73.vercel.app/',
    image: forumImage,
  },
  {
    title: 'ChatGPT Clone',
    description:
      'A ChatGPT-inspired chat app with conversation history and AI-generated responses rendered with Markdown.',
    technologies: [
      'React',
      'Vite',
      'Node.js',
      'Express',
      'MySQL',
      'Google GenAI',
      'Axios',
      'React Markdown',
      'React Syntax Highlighter',
    ],
    repositoryUrl: 'https://github.com/Gela711/chatGPT-clone',
    liveUrl: 'https://chat-gpt-clone-five-phi.vercel.app/',
    image: chatGptImage,
  },
  {
    title: 'Netflix Clone',
    description:
      'A Netflix-inspired movie browsing interface with a featured banner and movie-card rows.',
    technologies: [
      'React',
      'Vite',
      'React Router',
      'Axios',
      'Swiper',
      'Lucide React',
      'React Icons',
    ],
    repositoryUrl: 'https://github.com/Gela711/Netflix',
    liveUrl: 'https://netflix-woad-one.vercel.app',
    image: netflixImage,
  },
]
