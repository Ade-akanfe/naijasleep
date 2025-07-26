// components/ui/bullet-list.tsx
import React from "react";

interface BulletListProps {
  items: string[];
  className?: string;
}

export const BulletList = ({ items, className = "" }: BulletListProps) => (
  <ul
    className={`list-disc pl-6 space-y-1 text-[15.5px] text-gray-700 ${className}`}
  >
    {items.map((item, idx) => (
      <li key={idx}>{item}</li>
    ))}
  </ul>
);
