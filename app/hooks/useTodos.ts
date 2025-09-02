'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAccount } from 'wagmi';
import { Todo } from '../types/todo';

export function useTodos() {
  const { address } = useAccount();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch todos from API
  const fetchTodos = useCallback(async () => {
    if (!address) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/todos?address=${address}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch todos');
      }
      
      const data = await response.json();
      
      // Convert createdAt strings to Date objects
      const formattedTodos = data.map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt)
      }));
      
      setTodos(formattedTodos);
    } catch (err) {
      console.error('Error fetching todos:', err);
      setError('Failed to load todos. Please try again later.');
      
      // Use mock data as fallback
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
    } finally {
      setLoading(false);
    }
  }, [address]);

  // Fetch todos when address changes
  useEffect(() => {
    if (address) {
      fetchTodos();
    }
  }, [address, fetchTodos]);

  // Add a new todo
  const addTodo = async (text: string, category: Todo['category'], priority: Todo['priority'], isPublic: boolean = true) => {
    if (!address) return;
    
    try {
      setLoading(true);
      
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          category,
          priority,
          isPublic,
          createdBy: address,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create todo');
      }
      
      const newTodo = await response.json();
      
      // Update local state
      setTodos(prev => [
        {
          ...newTodo,
          createdAt: new Date(newTodo.createdAt)
        },
        ...prev
      ]);
      
      // Update user stats
      updateUserStats();
      
    } catch (err) {
      console.error('Error adding todo:', err);
      setError('Failed to add todo. Please try again.');
      
      // Optimistic update as fallback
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
    } finally {
      setLoading(false);
    }
  };

  // Toggle todo completion status
  const toggleTodo = async (id: string) => {
    try {
      const todoToUpdate = todos.find(todo => todo.id === id);
      
      if (!todoToUpdate) return;
      
      // Optimistic update
      setTodos(prev =>
        prev.map(todo =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
      
      // Update on server
      const response = await fetch(`/api/todos?id=${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          completed: !todoToUpdate.completed,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update todo');
      }
      
      // Update user stats if this is the user's todo
      if (todoToUpdate.createdBy === address) {
        updateUserStats();
      }
      
    } catch (err) {
      console.error('Error toggling todo:', err);
      setError('Failed to update todo. Please try again.');
      
      // Revert optimistic update on error
      fetchTodos();
    }
  };

  // Like or unlike a todo
  const likeTodo = async (id: string) => {
    if (!address) return;
    
    try {
      const todoToUpdate = todos.find(todo => todo.id === id);
      
      if (!todoToUpdate) return;
      
      const isLiked = todoToUpdate.likedBy.includes(address);
      
      // Optimistic update
      setTodos(prev =>
        prev.map(todo => {
          if (todo.id === id) {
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
      
      // Update on server
      const updatedLikedBy = isLiked
        ? todoToUpdate.likedBy.filter(addr => addr !== address)
        : [...todoToUpdate.likedBy, address];
        
      const response = await fetch(`/api/todos?id=${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          likes: isLiked ? todoToUpdate.likes - 1 : todoToUpdate.likes + 1,
          likedBy: updatedLikedBy,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update todo');
      }
      
    } catch (err) {
      console.error('Error liking todo:', err);
      setError('Failed to like todo. Please try again.');
      
      // Revert optimistic update on error
      fetchTodos();
    }
  };

  // Delete a todo
  const deleteTodo = async (id: string) => {
    if (!address) return;
    
    try {
      // Optimistic update
      const todoToDelete = todos.find(todo => todo.id === id);
      setTodos(prev => prev.filter(todo => todo.id !== id));
      
      // Delete on server
      const response = await fetch(`/api/todos?id=${id}&address=${address}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete todo');
      }
      
      // Update user stats if this was the user's todo
      if (todoToDelete && todoToDelete.createdBy === address) {
        updateUserStats();
      }
      
    } catch (err) {
      console.error('Error deleting todo:', err);
      setError('Failed to delete todo. Please try again.');
      
      // Revert optimistic update on error
      fetchTodos();
    }
  };

  // Update user stats
  const updateUserStats = async () => {
    if (!address) return;
    
    try {
      const userTodos = todos.filter(todo => todo.createdBy === address);
      const completedTodos = userTodos.filter(todo => todo.completed);
      
      await fetch('/api/users/stats', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          address,
          totalTodos: userTodos.length,
          completedTodos: completedTodos.length,
        }),
      });
    } catch (err) {
      console.error('Error updating user stats:', err);
    }
  };

  return {
    todos,
    loading,
    error,
    addTodo,
    toggleTodo,
    likeTodo,
    deleteTodo,
    refreshTodos: fetchTodos
  };
}

