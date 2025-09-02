'use client';

import { useState } from 'react';
import { Todo } from '../types/todo';
import { Address } from '@coinbase/onchainkit/identity';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onLike: (id: string) => void;
  onComment: (id: string, comment: string) => void;
  showSocial?: boolean;
}

export default function TodoItem({ 
  todo, 
  onToggle, 
  onDelete, 
  onLike, 
  onComment,
  showSocial = true 
}: TodoItemProps) {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onComment(todo.id, newComment.trim());
      setNewComment('');
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-4">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="mt-1 rounded border-border bg-surface"
        />
        
        <div className="flex-1">
          <p className={`${todo.completed ? 'line-through text-gray-500' : 'text-white'}`}>
            {todo.text}
          </p>
          
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
            <span>by <Address address={todo.createdBy} /></span>
            <span>{todo.createdAt.toLocaleDateString()}</span>
            {todo.isPublic && <span className="text-accent">Public</span>}
          </div>
          
          {showSocial && (
            <div className="flex items-center gap-4 mt-3">
              <button
                onClick={() => onLike(todo.id)}
                className="flex items-center gap-1 text-sm text-gray-400 hover:text-red-400 transition-colors"
              >
                ❤️ {todo.likes}
              </button>
              
              <button
                onClick={() => setShowComments(!showComments)}
                className="flex items-center gap-1 text-sm text-gray-400 hover:text-blue-400 transition-colors"
              >
                💬 {todo.comments.length}
              </button>
            </div>
          )}
          
          {showComments && (
            <div className="mt-4 space-y-2">
              {todo.comments.map((comment, index) => (
                <div key={index} className="bg-background rounded p-2 text-sm">
                  {comment}
                </div>
              ))}
              
              <form onSubmit={handleAddComment} className="flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="input flex-1 text-sm"
                />
                <button type="submit" className="btn-secondary text-sm">
                  Post
                </button>
              </form>
            </div>
          )}
        </div>
        
        <button
          onClick={() => onDelete(todo.id)}
          className="text-gray-400 hover:text-red-400 transition-colors"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
