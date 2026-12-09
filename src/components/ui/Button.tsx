import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary-dark" | "primary-light" | "outline-dark" | "outline-light" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps & {
  href: string;
  external?: boolean;
};

type NativeButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const variantClasses: Record<ButtonVariant, string> = {
  "primary-dark":
    "bg-[#101316] text-white hover:bg-[#252A2D] border border-[#101316]",
  "primary-light":
    "bg-white text-[#101316] hover:bg-[#ECECE7] border border-white",
  "outline-dark":
    "bg-transparent text-[#101316] border border-[#101316]/30 hover:border-[#101316] hover:bg-[#101316]/5",
  "outline-light":
    "bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/10",
  ghost:
    "bg-transparent text-current hover:opacity-80 border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs tracking-[0.04em]",
  md: "h-11 px-6 text-sm tracking-[0.02em]",
  lg: "h-12 px-7 text-sm tracking-[0.02em]",
};

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const {
    variant = "primary-dark",
    size = "md",
    className,
    children,
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 cursor-pointer whitespace-nowrap",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const {
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    ...buttonProps
  } = props as NativeButtonProps;
  void _variant;
  void _size;
  void _className;
  void _children;
  return (
    <button {...buttonProps} className={classes}>
      {children}
    </button>
  );
}
