import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ className = "", variant = 'dark' }) => {
  return (
    <div className={`flex items-center justify-center select-none ${className}`}>
      <Image
        src="https://villaqrmenu.b-cdn.net/tac-baharat/logo.png"
        alt="Taç Baharat Logo"
        width={120}
        height={60}
        className="object-contain"
        priority
      />
    </div>
  );
};

