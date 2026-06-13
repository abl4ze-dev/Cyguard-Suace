import React from 'react';
import { Link } from 'react-router-dom';

export default function PageNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground gap-4">
      <h1 className="text-6xl font-black text-primary">404</h1>
      <p className="text-xl text-muted-foreground">Page not found</p>
      <Link to="/" className="text-primary underline hover:opacity-80">Go home</Link>
    </div>
  );
}
