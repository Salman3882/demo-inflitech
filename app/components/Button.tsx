'use client'

import React from 'react';
import Link from 'next/link';

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'hero';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
  target?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  disabled = false,
  href,
  target,
  type = 'button',
  ...props
}: ButtonProps) {
  
  const baseClasses = "font-semibold rounded-xl transition-all duration-300 ease-out inline-flex items-center justify-center gap-2 border";
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const variantClasses = {
    primary: "gradient-brand-bg text-white border-transparent shadow-brand hover:scale-105 hover:shadow-xl",
    secondary: "bg-white text-brand-secondary border-brand-primary/20 hover:border-brand-primary hover:bg-brand-primary/5",
    hero: "gradient-brand-bg text-white border-transparent shadow-brand hover:scale-105 hover:shadow-2xl"
  };
  
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-none" : "";
  
  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${disabledClasses} ${className}`;

  const content = <span>{children}</span>;

  // Render as link if href is provided
  if (href) {
    return (
      <Link 
        href={href}
        target={target}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  // Render as button
  return (
    <button 
      type={type}
      className={classes}
      disabled={disabled}
      {...props}
    >
      {content}
    </button>
  );
}