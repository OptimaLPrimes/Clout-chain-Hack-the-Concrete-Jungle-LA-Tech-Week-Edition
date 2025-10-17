export interface Channel {
  id: string;
  name: string;
  youtubeId: string;
  description: string;
  avatar: string;
  banner: string;
  keywords: string;
  stats: {
    views: number;
    likes: number;
    comments: number;
    subscribers: number;
  };
  token: {
    name: string;
    symbol: string;
    price: number;
    marketCap: number;
    volume24h: number;
  };
}

export interface PortfolioItem {
  channelId: string;
  amount: number;
}
