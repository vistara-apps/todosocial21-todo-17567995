'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { User } from '../types/todo';

export default function UserProfile() {
  const { address } = useAccount();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('');

  // Fetch user profile
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!address) return;
      
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`/api/users?address=${address}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch user profile');
        }
        
        const userData = await response.json();
        setUser(userData);
        
        // Initialize form values
        setName(userData.name || '');
        setAvatar(userData.avatar || '');
        
      } catch (err) {
        console.error('Error fetching user profile:', err);
        setError('Failed to load profile. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserProfile();
  }, [address]);

  // Update user profile
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!address) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/users?address=${address}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          avatar,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update profile');
      }
      
      const updatedUser = await response.json();
      setUser(updatedUser);
      setIsEditing(false);
      
    } catch (err) {
      console.error('Error updating profile:', err);
      setError('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!address) {
    return null;
  }

  return (
    <div className="glass-effect rounded-xl p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Your Profile</h3>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="text-sm text-primary hover:underline"
          >
            Edit Profile
          </button>
        )}
      </div>
      
      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg mb-4">
          {error}
        </div>
      )}
      
      {isEditing ? (
        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm text-muted-foreground mb-1">
              Display Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your display name"
              className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
          </div>
          
          <div>
            <label htmlFor="avatar" className="block text-sm text-muted-foreground mb-1">
              Avatar URL
            </label>
            <input
              id="avatar"
              type="text"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              placeholder="Enter avatar URL"
              className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
            />
          </div>
          
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary text-white py-2 px-4 rounded-lg font-medium flex-1"
            >
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
            
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-secondary flex items-center justify-center">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name || 'User'}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-2xl">👤</div>
            )}
          </div>
          
          <div>
            <h4 className="text-lg font-medium text-foreground">
              {user?.name || 'Anonymous User'}
            </h4>
            <p className="text-sm text-muted-foreground break-all">
              {address}
            </p>
            <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
              <div>
                <span className="text-primary font-medium">{user?.totalTodos || 0}</span> todos
              </div>
              <div>
                <span className="text-green-400 font-medium">{user?.completedTodos || 0}</span> completed
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

