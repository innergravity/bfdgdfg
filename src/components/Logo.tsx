import React from 'react';
import { FileText, Zap } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LogoProps {
  className?: string;
  size?: number;
  iconSize?: number;
}

export const Logo: React.FC<LogoProps> = ({ className = "", size = 40, iconSize = 24 }) => (
  <div className={cn("flex items-center gap-2 group cursor-pointer", className)}>
    <div className="relative flex items-center justify-center">
      <div 
        className="bg-brand-600 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.4)] border border-brand-400/20 overflow-hidden transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] group-hover:scale-105"
        style={{ width: size, height: size }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-brand-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <FileText className="text-white relative z-10 transition-transform duration-500 group-hover:rotate-12" size={iconSize} strokeWidth={2.5} />
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shadow-sm transition-transform duration-500 group-hover:scale-110">
          <Zap size={8} className="text-brand-600 fill-brand-600 animate-pulse" />
        </div>
      </div>
    </div>
  </div>
);
