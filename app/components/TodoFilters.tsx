'use client';

import { useState } from 'react';
import { Todo } from '../types/todo';

interface TodoFiltersProps {
  onFilterChange: (filters: {
    category: string | null;
    priority: string | null;
    status: string | null;
  }) => void;
}

export default function TodoFilters({ onFilterChange }: TodoFiltersProps) {
  const [category, setCategory] = useState<string | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value === 'all' ? null : e.target.value;
    setCategory(value);
    onFilterChange({ category: value, priority, status });
  };

  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value === 'all' ? null : e.target.value;
    setPriority(value);
    onFilterChange({ category, priority: value, status });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value === 'all' ? null : e.target.value;
    setStatus(value);
    onFilterChange({ category, priority, status: value });
  };

  const handleReset = () => {
    setCategory(null);
    setPriority(null);
    setStatus(null);
    onFilterChange({ category: null, priority: null, status: null });
  };

  return (
    <div className="glass-effect rounded-xl p-4 mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <label htmlFor="category-filter" className="block text-xs text-muted-foreground mb-1">
            Category
          </label>
          <select
            id="category-filter"
            value={category || 'all'}
            onChange={handleCategoryChange}
            className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground text-sm"
          >
            <option value="all">All Categories</option>
            <option value="personal">Personal</option>
            <option value="work">Work</option>
            <option value="health">Health</option>
            <option value="learning">Learning</option>
            <option value="social">Social</option>
          </select>
        </div>
        
        <div className="flex-1">
          <label htmlFor="priority-filter" className="block text-xs text-muted-foreground mb-1">
            Priority
          </label>
          <select
            id="priority-filter"
            value={priority || 'all'}
            onChange={handlePriorityChange}
            className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground text-sm"
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>
        
        <div className="flex-1">
          <label htmlFor="status-filter" className="block text-xs text-muted-foreground mb-1">
            Status
          </label>
          <select
            id="status-filter"
            value={status || 'all'}
            onChange={handleStatusChange}
            className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground text-sm"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </div>
        
        <div className="flex items-end">
          <button
            onClick={handleReset}
            className="px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors text-sm w-full md:w-auto"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
}

