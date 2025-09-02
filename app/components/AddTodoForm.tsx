'use client';

import { useState } from 'react';

interface AddTodoFormProps {
  onAdd: (text: string, isPublic: boolean) => void;
}

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState('');
  const [isPublic, setIsPublic] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim(), isPublic);
      setText('');
      setIsPublic(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          className="input w-full"
          required
        />
      </div>
      
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isPublic}
            onChange={(e) => setIsPublic(e.target.checked)}
            className="rounded border-border bg-surface"
          />
          <span className="text-gray-300">Share publicly</span>
        </label>
        
        <button type="submit" className="btn-primary">
          Add Task
        </button>
      </div>
    </form>
  );
}
