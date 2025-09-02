'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
      <div className="text-8xl mb-6">🔍</div>
      <h1 className="text-4xl font-bold gradient-text mb-4">404 - Page Not Found</h1>
      <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <Link 
        href="/" 
        className="btn-primary text-white py-3 px-8 rounded-lg font-medium"
      >
        Return Home
      </Link>
    </div>
  );
}

