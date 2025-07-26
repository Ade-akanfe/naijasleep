// components/ui/section.tsx
import React from "react";

interface SectionProps {
  title: string;
  className?: string;
  children?: React.ReactNode;
}

export const Section = ({ title, className = "", children }: SectionProps) => (
  <div className={`mb-10 ${className}`}>
    <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
      {title}
    </h2>
    {children}
  </div>
);
