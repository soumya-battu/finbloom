import { StockData, CryptoData, TeamMember, Feature, WorkStep } from '../types';
import risheel from '../assets/risheel.png';
import abhinav from '../assets/abhinav.png';
export const mockStocks: StockData[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 185.42, change: 2.15, changePercent: 1.17 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.56, change: -1.23, changePercent: -0.85 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 4.67, changePercent: 1.25 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.33, change: -8.91, changePercent: -3.46 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.28, change: 12.45, changePercent: 1.44 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 151.94, change: 0.87, changePercent: 0.58 },
];

export const mockCrypto: CryptoData[] = [
  { symbol: 'BTC', name: 'Bitcoin', price: 67420.50, change: 1245.30, changePercent: 1.88 },
  { symbol: 'ETH', name: 'Ethereum', price: 3456.78, change: -89.23, changePercent: -2.52 },
  { symbol: 'SOL', name: 'Solana', price: 198.45, change: 8.91, changePercent: 4.69 },
  { symbol: 'ADA', name: 'Cardano', price: 0.87, change: 0.03, changePercent: 3.57 },
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Risheel',
    role: 'Full Stack Developer & Team Lead',
    image: risheel,
    linkedin: 'https://linkedin.com/in/alexchen',
    github: 'https://github.com/alexchen'
  },
  {
    name: 'Swabira',
    role: 'AI/ML Engineer',
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400',
    linkedin: 'https://linkedin.com/in/sarahjohnson',
    github: 'https://github.com/sarahjohnson'
  },
  {
    name: 'Abhinav Reddy',
    role: 'Backend Developer',
    image: abhinav,
    linkedin: 'https://linkedin.com/in/marcusrodriguez',
    github: 'https://github.com/marcusrodriguez'
  },
  {
    name: 'Charanya',
    role: 'Frontend Developer',
    image: 'https://images.pexels.com/photos/3783725/pexels-photo-3783725.jpeg?auto=compress&cs=tinysrgb&w=400',
    linkedin: 'https://linkedin.com/in/emilywang',
    github: 'https://github.com/emilywang'
  },
  {
    name: 'Sowmya',
    role: 'Data Engineer',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
    linkedin: 'https://linkedin.com/in/davidpark',
    github: 'https://github.com/davidpark'
  }
];

export const features: Feature[] = [
  {
    title: 'Real-Time Accuracy',
    description: 'Get instant access to live market data with sub-second updates powered by advanced APIs.',
    icon: 'Zap'
  },
  {
    title: 'Chat-Based Assistant',
    description: 'Interact naturally with our AI assistant to get personalized financial insights and analysis.',
    icon: 'MessageCircle'
  },
  {
    title: 'Personalized Responses',
    description: 'Receive tailored financial advice based on your portfolio, risk tolerance, and investment goals.',
    icon: 'User'
  },
  {
    title: 'API + LLM Integration',
    description: 'Seamlessly combines multiple data sources with advanced language models for comprehensive analysis.',
    icon: 'Cpu'
  },
  {
    title: 'Secure & Scalable',
    description: 'Enterprise-grade security with scalable architecture built on modern cloud infrastructure.',
    icon: 'Shield'
  },
  {
    title: 'Advanced Analytics',
    description: 'Deep market analysis with predictive modeling and trend identification capabilities.',
    icon: 'BarChart3'
  }
];

export const workSteps: WorkStep[] = [
  {
    title: 'Real-time Data Ingestion',
    description: 'Continuously collect live market data from multiple financial APIs and exchanges.',
    icon: 'Download'
  },
  {
    title: 'MongoDB Storage',
    description: 'Store and organize financial data in our high-performance database for instant retrieval.',
    icon: 'Database'
  },
  {
    title: 'LLM Data Grounding',
    description: 'Ground language models with current market data for accurate, contextual responses.',
    icon: 'Brain'
  },
  {
    title: 'Chat Interface',
    description: 'Interact with our AI through natural conversation to get personalized financial insights.',
    icon: 'MessageSquare'
  }
];