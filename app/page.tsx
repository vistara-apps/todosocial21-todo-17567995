'use client';

import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { useAccount } from 'wagmi';
import { useTodos } from './hooks/useTodos';
import TodoForm from './components/TodoForm';
import SocialFeed from './components/SocialFeed';
import StatsCard from './components/StatsCard';

export default function Home() {
  const { address, isConnected } = useAccount();
  const { todos, addTodo, toggleTodo, likeTodo, deleteTodo } = useTodos();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold gradient-text">Social Todo</h1>
            <p className="text-sm text-muted-foreground">Build habits together on Base</p>
          </div>
          <ConnectWallet />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {!isConnected ? (
          <div className="text-center py-20">
            <div className="text-8xl mb-6">🚀</div>
            <h2 className="text-3xl font-bold gradient-text mb-4">Welcome to Social Todo</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Connect your wallet to start building habits, sharing goals, and inspiring others in the Base community.
            </p>
            <div className="flex justify-center">
              <ConnectWallet />
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold gradient-text mb-2">Welcome back!</h2>
              <p className="text-muted-foreground">What will you accomplish today?</p>
            </div>

            <StatsCard todos={todos} />
            <TodoForm onAddTodo={addTodo} />
            <SocialFeed
              todos={todos}
              onToggleTodo={toggleTodo}
              onLikeTodo={likeTodo}
              onDeleteTodo={deleteTodo}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>Built on Base • Powered by OnchainKit</p>
        </div>
      </footer>
    </div>
  );
}
