import React from 'react';

interface FadeInOnLoadProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const FadeInOnLoad: React.FC<FadeInOnLoadProps> = ({
  children,
  className,
}) => {
  return className ? <div className={className}>{children}</div> : <>{children}</>;
};

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className,
}) => {
  return className ? <div className={className}>{children}</div> : <>{children}</>;
};

interface ScrollShowcaseProps {
  children: React.ReactNode;
  className?: string;
}

export const ScrollShowcase: React.FC<ScrollShowcaseProps> = ({
  children,
  className,
}) => {
  return className ? <div className={className}>{children}</div> : <>{children}</>;
};
