'use client';

import { useState } from 'react';
import { Todo } from '../types/todo';

interface TodoFormProps {
  onAddTodo: (text: string, category: Todo['category'], priority: Todo['priority'], isPublic: boolean) => void;
}

export default function TodoForm({ onAddTodo }: TodoFormProps) {
  const [text, setText] = useState('');
  const [category, setCategory] = useState<Todo['category']>('personal');
  const [priority, setPriority] = useState<Todo['priority']>('medium');
  const [isPublic, setIsPublic] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAddTodo(text.trim(), category, priority, isPublic);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-effect rounded-xl p-6 mb-8">
      <div className="space-y-4">
        <div>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What do you want to accomplish?"
            className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
          />
        </div>
        
        <div className="flex gap-4">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Todo['category'])}
            className="flex-1 px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
          >
            <option value="personal">Personal</option>
            <option value="work">Work</option>
            <option value="health">Health</option>
            <option value="learning">Learning</option>
            <option value="social">Social</option>
          </select>
          
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Todo['priority'])}
            className="flex-1 px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isPublic"
            checked={isPublic}
            onChange={(e) => setIsPublic(e.target.checked)}
            className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
          />
          <label htmlFor="isPublic" className="text-sm text-foreground">
            Share publicly (others can see and like this todo)
          </label>
        </div>
        
        <button
          type="submit"
          className="w-full btn-primary text-white py-3 px-6 rounded-lg font-medium"
        >
          Add Todo
        </button>
      </div>
    </form>
  );
}
