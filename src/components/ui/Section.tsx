import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  dark?: boolean;
}

export function Section({ children, className, dark = false, ...props }: SectionProps) {
  return (
    <section 
      className={cn(
        "py-20 lg:py-32", 
        dark ? "bg-dark-slate text-white" : "bg-white",
        className
      )} 
      {...props}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

export function SectionHeader({ title, subtitle, className, dark = false }: { title: string, subtitle?: string, className?: string, dark?: boolean }) {
  return (
    <div className={cn("text-center max-w-3xl mx-auto mb-16", className)}>
      {subtitle && <p className="text-brand-red font-black tracking-widest uppercase text-sm mb-3">{subtitle}</p>}
      <h2 className={cn("text-3xl md:text-5xl font-black tracking-tight mb-6 uppercase", dark && "text-white")}>
        {title}
      </h2>
      <div className="w-24 h-1.5 bg-brand-red mx-auto"></div>
    </div>
  )
}
