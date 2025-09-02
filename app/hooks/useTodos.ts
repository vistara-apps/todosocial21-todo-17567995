'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { Todo } from '../types/todo';

export function useTodos() {
  const { address } = useAccount();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);

  // Mock data for demo
  useEffect(() => {
    const mockTodos: Todo[] = [
      {
        id: '1',
        text: 'Learn about Base blockchain',
        completed: false,
        createdBy: '0x1234567890123456789012345678901234567890' as `0x${string}`,
        createdAt: new Date('2024-01-15'),
        likes: 12,
        likedBy: [],
        category: 'learning',
        priority: 'high',
        isPublic: true
      },
      {
        id: '2',
        text: 'Build my first DApp',
        completed: true,
        createdBy: '0x2345678901234567890123456789012345678901' as `0x${string}`,
        createdAt: new Date('2024-01-14'),
        likes: 8,
        likedBy: [],
        category: 'work',
        priority: 'medium',
        isPublic: true
      },
      {
        id: '3',
        text: 'Join Base community events',
        completed: false,
        createdBy: '0x3456789012345678901234567890123456789012' as `0x${string}`,
        createdAt: new Date('2024-01-13'),
        likes: 15,
        likedBy: [],
        category: 'social',
        priority: 'low',
        isPublic: true
      }
    ];
    setTodos(mockTodos);
  }, []);

  const addTodo = (text: string, category: Todo['category'], priority: Todo['priority'], isPublic: boolean = true) => {
    if (!address) return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdBy: address,
      createdAt: new Date(),
      likes: 0,
      likedBy: [],
      category,
      priority,
      isPublic
    };

    setTodos(prev => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const likeTodo = (id: string) => {
    if (!address) return;

    setTodos(prev =>
      prev.map(todo => {
        if (todo.id === id) {
          const isLiked = todo.likedBy.includes(address);
          return {
            ...todo,
            likes: isLiked ? todo.likes - 1 : todo.likes + 1,
            likedBy: isLiked
              ? todo.likedBy.filter(addr => addr !== address)
              : [...todo.likedBy, address]
          };
        }
        return todo;
      })
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  return {
    todos,
    loading,
    addTodo,
    toggleTodo,
    likeTodo,
    deleteTodo
  };
}
