'use client';

import { Todo } from '../types/todo';
import TodoCard from './TodoCard';

interface SocialFeedProps {
  todos: Todo[];
  onToggleTodo: (id: string) => void;
  onLikeTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
}

export default function SocialFeed({ todos, onToggleTodo, onLikeTodo, onDeleteTodo }: SocialFeedProps) {
  // Only show public todos in the social feed
  const publicTodos = todos.filter(todo => todo.isPublic);
  
  const sortedTodos = [...publicTodos].sort((a, b) => {
    // Sort by likes first, then by date
    if (a.likes !== b.likes) {
      return b.likes - a.likes;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold gradient-text">Community Feed</h2>
        <div className="text-sm text-muted-foreground">
          {publicTodos.length} public todos • {publicTodos.filter(t => t.completed).length} completed
        </div>
      </div>
      
      {sortedTodos.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold text-foreground mb-2">No public todos yet</h3>
          <p className="text-muted-foreground">Be the first to add a public todo and inspire others!</p>
        </div>
      ) : (
        sortedTodos.map((todo) => (
          <TodoCard
            key={todo.id}
            todo={todo}
            onToggle={() => onToggleTodo(todo.id)}
            onLike={() => onLikeTodo(todo.id)}
            onDelete={() => onDeleteTodo(todo.id)}
          />
        ))
      )}
    </div>
  );
}
