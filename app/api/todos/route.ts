import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { Todo } from '@/app/types/todo';

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

// GET /api/todos - Get all public todos
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const address = searchParams.get('address');
    
    // Get all todos from Redis
    const allTodos: Todo[] = await redis.get('todos') || [];
    
    // Filter todos based on query parameters
    let filteredTodos = allTodos;
    
    // If address is provided, filter todos by that address
    if (address) {
      filteredTodos = allTodos.filter(todo => 
        todo.createdBy === address || (todo.isPublic && todo.createdBy !== address)
      );
    } else {
      // Otherwise, only return public todos
      filteredTodos = allTodos.filter(todo => todo.isPublic);
    }
    
    return NextResponse.json(filteredTodos);
  } catch (error) {
    console.error('Error fetching todos:', error);
    return NextResponse.json({ error: 'Failed to fetch todos' }, { status: 500 });
  }
}

// POST /api/todos - Create a new todo
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, category, priority, isPublic, createdBy } = body;
    
    // Validate required fields
    if (!text || !category || !priority || !createdBy) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Get existing todos
    const todos: Todo[] = await redis.get('todos') || [];
    
    // Create new todo
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdBy,
      createdAt: new Date(),
      likes: 0,
      likedBy: [],
      category,
      priority,
      isPublic: isPublic !== undefined ? isPublic : true,
    };
    
    // Add new todo to the list
    todos.unshift(newTodo);
    
    // Save updated todos list
    await redis.set('todos', todos);
    
    return NextResponse.json(newTodo, { status: 201 });
  } catch (error) {
    console.error('Error creating todo:', error);
    return NextResponse.json({ error: 'Failed to create todo' }, { status: 500 });
  }
}

// PUT /api/todos/:id - Update a todo
export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'Todo ID is required' }, { status: 400 });
    }
    
    const body = await request.json();
    const { completed, likes, likedBy } = body;
    
    // Get existing todos
    const todos: Todo[] = await redis.get('todos') || [];
    
    // Find the todo to update
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
    }
    
    // Update the todo
    if (completed !== undefined) {
      todos[todoIndex].completed = completed;
    }
    
    if (likes !== undefined) {
      todos[todoIndex].likes = likes;
    }
    
    if (likedBy !== undefined) {
      todos[todoIndex].likedBy = likedBy;
    }
    
    // Save updated todos list
    await redis.set('todos', todos);
    
    return NextResponse.json(todos[todoIndex]);
  } catch (error) {
    console.error('Error updating todo:', error);
    return NextResponse.json({ error: 'Failed to update todo' }, { status: 500 });
  }
}

// DELETE /api/todos/:id - Delete a todo
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const address = searchParams.get('address');
    
    if (!id || !address) {
      return NextResponse.json(
        { error: 'Todo ID and address are required' },
        { status: 400 }
      );
    }
    
    // Get existing todos
    const todos: Todo[] = await redis.get('todos') || [];
    
    // Find the todo to delete
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
    }
    
    // Check if the user is the owner of the todo
    if (todos[todoIndex].createdBy !== address) {
      return NextResponse.json(
        { error: 'Unauthorized: You can only delete your own todos' },
        { status: 403 }
      );
    }
    
    // Remove the todo
    const deletedTodo = todos.splice(todoIndex, 1)[0];
    
    // Save updated todos list
    await redis.set('todos', todos);
    
    return NextResponse.json(deletedTodo);
  } catch (error) {
    console.error('Error deleting todo:', error);
    return NextResponse.json({ error: 'Failed to delete todo' }, { status: 500 });
  }
}

