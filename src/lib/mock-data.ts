import type { Channel, PortfolioItem } from './types';

export const channels: Channel[] = [
  {
    id: 'tech-d-vine',
    name: 'Tech D-Vine',
    youtubeId: 'UC-lHJZR3Gqxm24_Vd_AJ5Yw',
    description: 'Diving deep into the world of technology, from the latest gadgets to complex code. Join us for tutorials, reviews, and tech news.',
    avatar: 'https://picsum.photos/seed/1/100/100',
    banner: 'https://picsum.photos/seed/101/1200/300',
    keywords: 'tech, programming, gadgets, reviews',
    stats: {
      views: 1250000,
      likes: 85000,
      comments: 12000,
      subscribers: 250000,
    },
    token: {
      name: 'TechVine Token',
      symbol: 'TDV',
      price: 12.45,
      marketCap: 12450000,
      volume24h: 350000,
    },
  },
  {
    id: 'gourmet-journeys',
    name: 'Gourmet Journeys',
    youtubeId: 'UCAuUUnm2o51vsh_g-s-r2Zw',
    description: 'Embark on a culinary adventure with us! Exploring global cuisines, sharing delicious recipes, and reviewing the finest restaurants.',
    avatar: 'https://picsum.photos/seed/2/100/100',
    banner: 'https://picsum.photos/seed/102/1200/300',
    keywords: 'food, cooking, recipes, travel, cuisine',
    stats: {
      views: 2300000,
      likes: 150000,
      comments: 25000,
      subscribers: 480000,
    },
    token: {
      name: 'Gourmet Coin',
      symbol: 'GMC',
      price: 25.80,
      marketCap: 25800000,
      volume24h: 890000,
    },
  },
  {
    id: 'pixel-pioneers',
    name: 'Pixel Pioneers',
    youtubeId: 'UC7-g_Lg_j3_n9z3A4Yyv7g',
    description: 'Your ultimate source for gaming. From indie gems to AAA blockbusters, we cover it all with walkthroughs, reviews, and live streams.',
    avatar: 'https://picsum.photos/seed/3/100/100',
    banner: 'https://picsum.photos/seed/103/1200/300',
    keywords: 'gaming, esports, live stream, video games',
    stats: {
      views: 5800000,
      likes: 420000,
      comments: 65000,
      subscribers: 1200000,
    },
    token: {
      name: 'Pixel Token',
      symbol: 'PXL',
      price: 42.15,
      marketCap: 42150000,
      volume24h: 1500000,
    },
  },
  {
    id: 'zenith-finance',
    name: 'Zenith Finance',
    youtubeId: 'UC8-g_Lg_j3_n9z3A4Yyv7g',
    description: 'Mastering the world of finance, crypto, and investing. We provide market analysis, trading strategies, and educational content.',
    avatar: 'https://picsum.photos/seed/4/100/100',
    banner: 'https://picsum.photos/seed/104/1200/300',
    keywords: 'finance, crypto, investing, trading, stocks',
    stats: {
      views: 950000,
      likes: 60000,
      comments: 8000,
      subscribers: 150000,
    },
    token: {
      name: 'Zenith Coin',
      symbol: 'ZFC',
      price: 8.75,
      marketCap: 8750000,
      volume24h: 210000,
    },
  },
    {
    id: 'fit-fusion',
    name: 'Fit Fusion',
    youtubeId: 'UC-g_Lg_j3_n9z3A4Yyv7h',
    description: 'Your daily dose of fitness, wellness, and healthy living. Workouts, nutrition tips, and mindfulness practices for a better you.',
    avatar: 'https://picsum.photos/seed/5/100/100',
    banner: 'https://picsum.photos/seed/105/1200/300',
    keywords: 'fitness, health, wellness, workout, nutrition',
    stats: {
      views: 1800000,
      likes: 110000,
      comments: 15000,
      subscribers: 350000,
    },
    token: {
      name: 'Fusion Fuel',
      symbol: 'FFL',
      price: 18.20,
      marketCap: 18200000,
      volume24h: 550000,
    },
  },
];

export const userPortfolio: PortfolioItem[] = [
  { channelId: 'pixel-pioneers', amount: 50 },
  { channelId: 'gourmet-journeys', amount: 120 },
  { channelId: 'tech-d-vine', amount: 250 },
];

export const getChannelById = (id: string): Channel | undefined => {
  return channels.find(channel => channel.id === id);
};

export const calculateEngagementScore = (stats: Channel['stats']): number => {
  const { views, likes, comments } = stats;
  return Math.round((views * 0.4 + likes * 0.3 + comments * 0.3) / 1000);
};

export const generateEngagementHistory = (baseScore: number) => {
    const history = [];
    let currentScore = baseScore;
    for (let i = 30; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const fluctuation = (Math.random() - 0.5) * (baseScore * 0.1);
        currentScore = Math.max(0, currentScore + fluctuation);
        history.push({
            date: date.toISOString().split('T')[0],
            score: Math.round(currentScore),
        });
    }
    return history;
}
