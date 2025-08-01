export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface CryptoData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  linkedin?: string;
  github?: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface WorkStep {
  title: string;
  description: string;
  icon: string;
}