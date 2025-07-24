
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

const Logo: React.FC<LogoProps> = ({ className = "", variant = 'dark' }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <span className={`text-2xl font-medium tracking-tight ${
        variant === 'light' ? 'text-white' : 'text-gray-900'
      }`}>
        ran
        <span className="text-rangka-green-500">g</span>
        ka
      </span>
    </div>
  );
};

export default Logo;
