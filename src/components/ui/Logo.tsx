import React from 'react';
import { cn } from '../../lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={cn("fill-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 15 25 L 40 25 L 47 85 L 35 85 Z" />
      <path d="M 58 25 L 83 25 L 73 55 L 88 55 L 63 85 L 51 85 L 60 55 L 45 55 Z" />
    </svg>
  );
}
