import React from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "white";
  size?: "sm" | "md" | "lg" | "icon";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-bold rounded-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red disabled:opacity-50 disabled:pointer-events-none uppercase tracking-wide cursor-pointer active:scale-[0.98] duration-200";
    
    const variants = {
      primary: "bg-brand-red text-white hover:bg-brand-red-dark shadow-sm",
      secondary: "bg-dark-slate text-white hover:bg-dark-gray",
      white: "bg-white text-brand-red hover:bg-slate-100 shadow-sm border border-slate-200",
      outline: "border-2 border-dark-slate text-dark-slate hover:bg-dark-slate hover:text-white",
      ghost: "hover:bg-slate-100 text-slate-700",
    };

    const sizes = {
      sm: "h-9 px-4 text-xs",
      md: "h-11 px-6 text-sm",
      lg: "h-14 px-8 text-base",
      icon: "h-10 w-10",
    };

    const combinedClassName = cn(baseStyles, variants[variant], sizes[size], className);

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<any>, {
        className: cn(combinedClassName, children.props.className),
        ref: ref as any,
        ...props,
      });
    }

    return (
      <button
        ref={ref}
        className={combinedClassName}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
