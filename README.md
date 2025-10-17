# CloutChain

**Trade Engagement. Invest in Influence.**

CloutChain is a Web3 dApp that lets you mint, trade, and view ERC-20 tokens representing YouTube channels, where token prices depend on real engagement. It's a decentralized platform that transforms creator influence into a tradable asset, creating a new economy for the creator ecosystem.

## 🚀 Core Features

- **Tokenize Your Influence**: Creators can link their YouTube channel and mint a unique ERC-20 token that represents their brand and community.
- **Dynamic Valuation**: A proprietary oracle calculates an "Engagement Score" based on real-time YouTube metrics (views, likes, comments), which influences the intrinsic value of a creator's token.
- **Invest in Creators**: Fans and investors can discover, buy, and sell creator tokens, speculating on a channel's future growth and engagement.
- **Creator Dashboard**: A dedicated space for creators to manage their token, view earnings from trades, and track their channel's engagement analytics.
- **Investor Dashboard**: A comprehensive view for investors to manage their portfolio, explore trending creator tokens, and execute trades.
- **Explore Page**: A marketplace to discover all listed creators, with filters for top-performing, most engaged, and newly minted tokens.

## 🧰 Tech Stack

- **Frontend**: [Next.js](https://nextjs.org/) (React with App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with [shadcn/ui](https://ui.shadcn.com/) for a modern, component-based design system.
- **AI & Generative UI**: [Google's Genkit](https://firebase.google.com/docs/genkit) for AI-powered features like content summarization and description generation.
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) for lightweight, global state management.
- **Forms**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) for validation.
- **Charts**: [Recharts](https://recharts.org/) for beautiful and responsive data visualizations.
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for smooth and delightful user interface animations.

## 🛠️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 20 or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation & Running the App

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-repo/cloutchain.git
    cd cloutchain
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

## 📂 Folder Structure

The project follows a standard Next.js App Router structure with some added conventions for scalability.

```
.
├── src
│   ├── app                 # Main application routes (pages)
│   │   ├── (main)          # Layout for authenticated app pages
│   │   ├── globals.css     # Global styles and Tailwind directives
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Landing page
│   ├── components
│   │   ├── dashboard       # Components specific to dashboard pages
│   │   ├── layout          # Layout components (Header, Sidebar, etc.)
│   │   ├── shared          # Reusable components across the app
│   │   └── ui              # Core UI components from shadcn/ui
│   ├── hooks               # Custom React hooks
│   ├── lib                 # Utility functions, type definitions, and mock data
│   │   ├── mock-data.ts    # Sample data for channels and portfolio
│   │   ├── types.ts        # TypeScript type definitions
│   │   └── utils.ts        # Utility functions (e.g., cn for classnames)
│   └── ai
│       ├── flows           # Genkit AI flows
│       └── genkit.ts       # Genkit initialization
├── public                  # Static assets
├── .env                    # Environment variables
├── next.config.ts          # Next.js configuration
├── package.json            # Project dependencies and scripts
└── tailwind.config.ts      # Tailwind CSS configuration
```

This should provide a clear and helpful overview of the CloutChain project.
