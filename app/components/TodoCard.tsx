'use client';

import { Todo } from '../types/todo';
import { Address } from '@coinbase/onchainkit/identity';
import { useAccount } from 'wagmi';

interface TodoCardProps {
  todo: Todo;
  onToggle: () => void;
  onLike: () => void;
  onDelete: () => void;
}

export default function TodoCard({ todo, onToggle, onLike, onDelete }: TodoCardProps) {
  const { address } = useAccount();
  const isLiked = address ? todo.likedBy.includes(address) : false;
  const isOwner = address === todo.createdBy;

  const getPriorityColor = (priority: Todo['priority']) => {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
    }
  };

  const getCategoryEmoji = (category: Todo['category']) => {
    switch (category) {
      case 'personal': return '👤';
      case 'work': return '💼';
      case 'health': return '🏃';
      case 'learning': return '📚';
      case 'social': return '👥';
    }
  };

  return (
    <div className="todo-card glass-effect rounded-xl p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggle}
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              todo.completed
                ? 'bg-primary border-primary text-white'
                : 'border-border hover:border-primary'
            }`}
          >
            {todo.completed && '✓'}
          </button>
          <div>
            <p className={`text-lg ${todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
              {todo.text}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="social-badge">
                {getCategoryEmoji(todo.category)} {todo.category}
              </span>
              <span className={`text-sm font-medium ${getPriorityColor(todo.priority)}`}>
                {todo.priority} priority
              </span>
            </div>
          </div>
        </div>
        
        {isOwner && (
          <button
            onClick={onDelete}
            className="text-red-400 hover:text-red-300 transition-colors"
          >
            🗑️
          </button>
        )}
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Address address={todo.createdBy} />
          <span>•</span>
          <span>{todo.createdAt.toLocaleDateString()}</span>
        </div>
        
        <button
          onClick={onLike}
          className={`flex items-center gap-1 transition-colors ${
            isLiked ? 'text-red-400' : 'text-muted-foreground hover:text-red-400'
          }`}
        >
          <span>{isLiked ? '❤️' : '🤍'}</span>
          <span>{todo.likes}</span>
        </button>
      </div>
    </div>
  );
}
