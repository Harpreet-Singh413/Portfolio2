import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  isExternal?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  target,
  rel,
  icon,
  iconRight,
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-mono text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-200 focus-visible:outline-2 focus-visible:outline-dossier-focus select-none";

  const sizeStyles = {
    sm: "px-3.5 py-1.5 gap-1.5 text-xs",
    md: "px-5 py-2.5 gap-2 text-xs sm:text-sm",
    lg: "px-6 py-3.5 gap-2.5 text-sm",
  };

  const variantStyles = {
    primary: "bg-dossier-primary text-dossier-bg hover:bg-white active:scale-[0.98] border border-dossier-primary",
    secondary: "bg-dossier-surface hover:bg-dossier-surface-elevated text-dossier-primary border border-dossier-border hover:border-dossier-accent/50",
    outline: "bg-transparent hover:bg-dossier-surface/60 text-dossier-primary border border-dossier-border hover:border-dossier-accent active:scale-[0.98]",
    ghost: "bg-transparent text-dossier-secondary hover:text-dossier-primary hover:bg-dossier-surface/40 p-0",
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    const isExternal = target === '_blank' || href.startsWith('http');
    const safeRel = isExternal ? (rel || 'noopener noreferrer') : rel;

    return (
      <a
        href={href}
        className={combinedStyles}
        target={target}
        rel={safeRel}
        download={download}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        <span>{children}</span>
        {iconRight && <span className="shrink-0">{iconRight}</span>}
      </a>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </button>
  );
};
