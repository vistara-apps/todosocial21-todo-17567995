'use client';

import { Todo } from '../types/todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onLike: (id: string) => void;
  onComment: (id: string, comment: string) => void;
  showSocial?: boolean;
}

export default function TodoList({ 
  todos, 
  onToggle, 
  onDelete, 
  onLike, 
  onComment,
  showSocial = true 
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        No tasks yet. Add one above!
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onLike={onLike}
          onComment={onComment}
          showSocial={showSocial}
        />
      ))}
    </div>
  );
}
