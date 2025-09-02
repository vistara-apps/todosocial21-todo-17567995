# Social Todo App

A social todo application built on Base blockchain that allows users to create, manage, and share todo items with the community.

## Features

- 🔐 Wallet-based authentication
- ✅ Todo creation and management
- 🌐 Social sharing of todos
- ❤️ Like and engagement features
- 👤 User profiles
- 📊 Statistics and progress tracking
- 🔍 Advanced filtering and categorization
- 🔔 Notifications for user actions

## Tech Stack

- **Frontend**: Next.js, React, TailwindCSS
- **Backend**: Next.js API routes, Redis
- **Blockchain**: Base, OnchainKit, Wagmi
- **Styling**: TailwindCSS with custom components
- **Data Storage**: Upstash Redis

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Upstash Redis account (for database)

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key
UPSTASH_REDIS_REST_URL=your_upstash_redis_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_token
```

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/vistara-apps/todosocial21-todo-17567995.git
   cd todosocial21-todo-17567995
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
├── app/
│   ├── api/                 # API routes
│   │   ├── todos/           # Todo API endpoints
│   │   └── users/           # User API endpoints
│   ├── components/          # React components
│   ├── hooks/               # Custom React hooks
│   ├── types/               # TypeScript type definitions
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout component
│   ├── page.tsx             # Main page component
│   └── providers.tsx        # Context providers
├── public/                  # Static assets
├── API_DOCUMENTATION.md     # API documentation
├── PRODUCT_REQUIREMENTS.md  # Product requirements document
├── README.md                # Project documentation
└── package.json             # Project dependencies and scripts
```

## API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API documentation.

## Product Requirements

See [PRODUCT_REQUIREMENTS.md](./PRODUCT_REQUIREMENTS.md) for detailed product requirements.

## Development

### Code Style

This project uses ESLint and TypeScript for code quality and type checking. Run the linter with:

```bash
npm run lint
# or
yarn lint
```

### Building for Production

```bash
npm run build
# or
yarn build
```

### Running in Production

```bash
npm run start
# or
yarn start
```

## Deployment

This application can be deployed to Vercel with minimal configuration:

1. Connect your GitHub repository to Vercel
2. Set up the environment variables in the Vercel dashboard
3. Deploy the application

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a pull request

## License

This project is licensed under the MIT License.

## Acknowledgements

- [OnchainKit](https://github.com/coinbase/onchainkit) for blockchain integration
- [Wagmi](https://wagmi.sh/) for wallet connection
- [Next.js](https://nextjs.org/) for the React framework
- [TailwindCSS](https://tailwindcss.com/) for styling
- [Upstash Redis](https://upstash.com/) for database

