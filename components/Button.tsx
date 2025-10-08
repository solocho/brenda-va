import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  to?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ to, onClick, children, variant = 'primary', className = '' }) => {
  const baseClasses = "px-8 py-3 font-semibold rounded-full transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary inline-block text-center";

  const styles = {
    primary: "bg-brand-primary text-brand-white shadow-lg hover:bg-brand-secondary",
    secondary: "bg-transparent border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-brand-white",
  };

  const combinedClasses = `${baseClasses} ${styles[variant]} ${className}`;

  if (to) {
    // If the link is internal to the page (starts with #), handle with a custom scroll to avoid HashRouter conflicts
    if (to.startsWith('#')) {
      const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetId = to.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      };

      return (
        <a href={to} onClick={handleScroll} className={combinedClasses}>
          {children}
        </a>
      );
    }
    // Otherwise, use React Router's Link for navigation
    return (
      <Link to={to} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
};

export default Button;