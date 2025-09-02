export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdBy: `0x${string}`;
  createdAt: Date;
  likes: number;
  likedBy: `0x${string}`[];
  category: 'personal' | 'work' | 'health' | 'learning' | 'social';
  priority: 'low' | 'medium' | 'high';
  isPublic: boolean;
}

export interface User {
  address: `0x${string}`;
  name?: string;
  avatar?: string;
  totalTodos: number;
  completedTodos: number;
}
