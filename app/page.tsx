'use client';

import { useState } from 'react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { useAccount } from 'wagmi';
import { useTodos } from './hooks/useTodos';
import TodoForm from './components/TodoForm';
import SocialFeed from './components/SocialFeed';
import StatsCard from './components/StatsCard';
import UserProfile from './components/UserProfile';
import TodoFilters from './components/TodoFilters';
import { Todo } from './types/todo';
import { NotificationProvider, useNotification } from './components/Notification';

function TodoApp() {
  const { address, isConnected } = useAccount();
  const { todos, addTodo, toggleTodo, likeTodo, deleteTodo, loading, error, refreshTodos } = useTodos();
  const { showNotification } = useNotification();
  const [filters, setFilters] = useState({
    category: null as string | null,
    priority: null as string | null,
    status: null as string | null,
  });
  const [activeTab, setActiveTab] = useState<'all' | 'my'>('all');

  // Handle filter changes
  const handleFilterChange = (newFilters: {
    category: string | null;
    priority: string | null;
    status: string | null;
  }) => {
    setFilters(newFilters);
  };

  // Apply filters to todos
  const filteredTodos = todos.filter(todo => {
    // Filter by category
    if (filters.category && todo.category !== filters.category) {
      return false;
    }
    
    // Filter by priority
    if (filters.priority && todo.priority !== filters.priority) {
      return false;
    }
    
    // Filter by status
    if (filters.status === 'completed' && !todo.completed) {
      return false;
    }
    if (filters.status === 'pending' && todo.completed) {
      return false;
    }
    
    // Filter by tab
    if (activeTab === 'my' && todo.createdBy !== address) {
      return false;
    }
    
    return true;
  });

  // Handle adding a todo with notification
  const handleAddTodo = (text: string, category: Todo['category'], priority: Todo['priority'], isPublic: boolean) => {
    addTodo(text, category, priority, isPublic);
    showNotification('Todo added successfully!', 'success');
  };

  // Handle toggling a todo with notification
  const handleToggleTodo = (id: string) => {
    toggleTodo(id);
    const todo = todos.find(t => t.id === id);
    if (todo) {
      showNotification(
        todo.completed ? 'Todo marked as incomplete' : 'Todo completed! 🎉',
        'success'
      );
    }
  };

  // Handle deleting a todo with notification
  const handleDeleteTodo = (id: string) => {
    deleteTodo(id);
    showNotification('Todo deleted', 'info');
  };

  // Handle refreshing todos
  const handleRefresh = () => {
    refreshTodos();
    showNotification('Todos refreshed', 'info');
  };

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

            {/* User Profile */}
            <UserProfile />
            
            {/* Stats Card */}
            <StatsCard todos={todos} />
            
            {/* Todo Form */}
            <TodoForm onAddTodo={handleAddTodo} />
            
            {/* Todo Filters and Tabs */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex space-x-4 border-b border-border">
                  <button
                    onClick={() => setActiveTab('all')}
                    className={`py-2 px-4 ${
                      activeTab === 'all'
                        ? 'border-b-2 border-primary text-primary'
                        : 'text-muted-foreground'
                    }`}
                  >
                    All Todos
                  </button>
                  <button
                    onClick={() => setActiveTab('my')}
                    className={`py-2 px-4 ${
                      activeTab === 'my'
                        ? 'border-b-2 border-primary text-primary'
                        : 'text-muted-foreground'
                    }`}
                  >
                    My Todos
                  </button>
                </div>
                
                <button
                  onClick={handleRefresh}
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                  disabled={loading}
                >
                  {loading ? 'Refreshing...' : '↻ Refresh'}
                </button>
              </div>
              
              <TodoFilters onFilterChange={handleFilterChange} />
              
              {/* Error Message */}
              {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-lg">
                  {error}
                </div>
              )}
              
              {/* Social Feed */}
              <SocialFeed
                todos={filteredTodos}
                onToggleTodo={handleToggleTodo}
                onLikeTodo={likeTodo}
                onDeleteTodo={handleDeleteTodo}
              />
            </div>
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

export default function Home() {
  return (
    <NotificationProvider>
      <TodoApp />
    </NotificationProvider>
  );
}

