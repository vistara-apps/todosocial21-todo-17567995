import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { User } from '@/app/types/todo';

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

// GET /api/users/:address - Get user profile
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const address = searchParams.get('address');
    
    if (!address) {
      return NextResponse.json({ error: 'Address is required' }, { status: 400 });
    }
    
    // Get user from Redis
    let user: User | null = await redis.get(`user:${address}`);
    
    // If user doesn't exist, create a new one
    if (!user) {
      user = {
        address: address as `0x${string}`,
        totalTodos: 0,
        completedTodos: 0
      };
      await redis.set(`user:${address}`, user);
    }
    
    return NextResponse.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
  }
}

// PUT /api/users/:address - Update user profile
export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const address = searchParams.get('address');
    
    if (!address) {
      return NextResponse.json({ error: 'Address is required' }, { status: 400 });
    }
    
    const body = await request.json();
    const { name, avatar } = body;
    
    // Get existing user
    let user: User | null = await redis.get(`user:${address}`);
    
    // If user doesn't exist, create a new one
    if (!user) {
      user = {
        address: address as `0x${string}`,
        totalTodos: 0,
        completedTodos: 0
      };
    }
    
    // Update user fields
    if (name !== undefined) {
      user.name = name;
    }
    
    if (avatar !== undefined) {
      user.avatar = avatar;
    }
    
    // Save updated user
    await redis.set(`user:${address}`, user);
    
    return NextResponse.json(user);
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}

// POST /api/users/stats - Update user stats
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { address, totalTodos, completedTodos } = body;
    
    if (!address) {
      return NextResponse.json({ error: 'Address is required' }, { status: 400 });
    }
    
    // Get existing user
    let user: User | null = await redis.get(`user:${address}`);
    
    // If user doesn't exist, create a new one
    if (!user) {
      user = {
        address: address as `0x${string}`,
        totalTodos: 0,
        completedTodos: 0
      };
    }
    
    // Update user stats
    if (totalTodos !== undefined) {
      user.totalTodos = totalTodos;
    }
    
    if (completedTodos !== undefined) {
      user.completedTodos = completedTodos;
    }
    
    // Save updated user
    await redis.set(`user:${address}`, user);
    
    return NextResponse.json(user);
  } catch (error) {
    console.error('Error updating user stats:', error);
    return NextResponse.json({ error: 'Failed to update user stats' }, { status: 500 });
  }
}

