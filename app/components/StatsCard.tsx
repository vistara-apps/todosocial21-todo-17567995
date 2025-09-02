'use client';

import { Todo } from '../types/todo';
import { useAccount } from 'wagmi';

interface StatsCardProps {
  todos: Todo[];
}

export default function StatsCard({ todos }: StatsCardProps) {
  const { address } = useAccount();
  
  const userTodos = todos.filter(todo => todo.createdBy === address);
  const completedTodos = userTodos.filter(todo => todo.completed);
  const totalLikes = userTodos.reduce((sum, todo) => sum + todo.likes, 0);
  
  const completionRate = userTodos.length > 0 ? Math.round((completedTodos.length / userTodos.length) * 100) : 0;

  return (
    <div className="glass-effect rounded-xl p-6 mb-8">
      <h3 className="text-lg font-semibold text-foreground mb-4">Your Stats</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">{userTodos.length}</div>
          <div className="text-sm text-muted-foreground">Total Todos</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400">{completedTodos.length}</div>
          <div className="text-sm text-muted-foreground">Completed</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-400">{completionRate}%</div>
          <div className="text-sm text-muted-foreground">Success Rate</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-red-400">{totalLikes}</div>
          <div className="text-sm text-muted-foreground">Total Likes</div>
        </div>
      </div>
    </div>
  );
}
