import React from 'react';
import { cn } from '@/lib/utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'glass' | 'card' | 'outline';
  hoverEffect?: boolean;
}

export function Card({
  children,
  className,
  variant = 'glass',
  hoverEffect = true,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        variant === 'glass' && 'glass p-6',
        variant === 'card' && 'glass-card p-6',
        variant === 'outline' && 'bg-slate-900/50 border border-slate-800 rounded-2xl p-6',
        hoverEffect && variant !== 'card' && 'hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'violet' | 'emerald' | 'amber' | 'rose' | 'slate';
  children: React.ReactNode;
}

export function Badge({ variant = 'violet', children, className, ...props }: BadgeProps) {
  return (
    <span className={cn(`badge badge-${variant}`, className)} {...props}>
      {children}
    </span>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'btn',
        `btn-${variant}`,
        size === 'sm' && 'btn-sm',
        size === 'lg' && 'btn-lg',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          'input-base',
          error && 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/20',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-rose-400 mt-1">{error}</p>}
    </div>
  );
}

interface AvatarProps {
  src?: string | null;
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function Avatar({ src, name, size = 'md', className }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg font-bold',
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn(
          'rounded-full object-cover border border-slate-700/50 shadow-sm',
          sizeClasses[size],
          className
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-full bg-gradient-to-br from-violet-600 to-indigo-700 text-white font-medium flex items-center justify-center border border-slate-700/50 shadow-sm',
        sizeClasses[size],
        className
      )}
    >
      {initials}
    </div>
  );
}
