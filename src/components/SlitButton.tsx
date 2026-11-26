import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';

export type SlitVariant = 'dark' | 'light' | 'neutral' | 'outline-light' | 'outline-dark';
export type SlitSize = 'sm' | 'md' | 'lg' | 'cta';

interface SlitButtonProps {
  children: React.ReactNode;
  variant?: SlitVariant;
  size?: SlitSize;
  icon?: 'arrow' | 'play' | 'none';
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const SIZE_CLASSES: Record<SlitSize, string> = {
  sm: 'text-[13px] font-medium px-3.5 py-1.5',
  md: 'text-[14px] font-medium px-4 py-2',
  lg: 'text-[16px] md:text-[17px] font-medium px-5 py-2.5',
  cta: 'text-[17px] md:text-[18px] font-semibold px-6 py-3',
};

const BASE_VARIANT_CLASSES: Record<SlitVariant, string> = {
  dark: 'bg-[#101010] text-white',
  light: 'bg-white text-[#101010]',
  neutral: 'bg-[#e0e0e0] text-[#101010]',
  'outline-light': 'bg-transparent text-white',
  'outline-dark': 'bg-transparent text-[#101010]',
};

const REVEAL_VARIANT_CLASSES: Record<SlitVariant, string> = {
  dark: 'bg-white text-[#101010]',
  light: 'bg-[#101010] text-white',
  neutral: 'bg-[#101010] text-white',
  'outline-light': 'bg-white text-[#101010]',
  'outline-dark': 'bg-[#101010] text-white',
};

const OUTER_BORDER_CLASSES: Record<SlitVariant, string> = {
  dark: 'border border-[#101010]',
  light: 'border border-white',
  neutral: 'border border-[#e0e0e0]',
  'outline-light': 'border border-white/65 hover:border-white',
  'outline-dark': 'border border-black/25 hover:border-black',
};

export const SlitButton: React.FC<SlitButtonProps> = ({
  children,
  variant = 'dark',
  size = 'md',
  icon = 'arrow',
  onClick,
  href,
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const iconEl =
    icon === 'arrow' ? (
      <ArrowUpRight className="w-[1em] h-[1em] stroke-[2]" />
    ) : icon === 'play' ? (
      <Play className="w-[0.75em] h-[0.75em] fill-current" />
    ) : null;

  const content = (
    <>
      <span className={`slit-layer slit-layer-base ${SIZE_CLASSES[size]} ${BASE_VARIANT_CLASSES[variant]}`}>
        <span>{children}</span>
        {iconEl}
      </span>
      <span
        aria-hidden="true"
        className={`slit-layer slit-layer-reveal ${SIZE_CLASSES[size]} ${REVEAL_VARIANT_CLASSES[variant]}`}
      >
        <span>{children}</span>
        {iconEl}
      </span>
    </>
  );

  const sharedClass = `slit-btn ${OUTER_BORDER_CLASSES[variant]} ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} data-cursor-grow="true" className={sharedClass}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} data-cursor-grow="true" className={sharedClass}>
      {content}
    </button>
  );
};
