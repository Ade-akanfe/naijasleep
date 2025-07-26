"use client";

import { useState, useEffect } from "react";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  pause?: number;
  className?: string;
}

export default function TypewriterText({
  text,
  speed = 100,
  pause = 2000,
  className = "",
}: TypewriterTextProps) {
  const [display, setDisplay] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (!isDeleting && index < text.length) {
      timeout = setTimeout(() => {
        setIndex(index + 1);
        setDisplay(text.substring(0, index + 1));
      }, speed);
    } else if (!isDeleting && index === text.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pause);
    } else if (isDeleting && index > 0) {
      timeout = setTimeout(() => {
        setIndex(index - 1);
        setDisplay(text.substring(0, index - 1));
      }, speed);
    } else if (isDeleting && index === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, pause);
    }

    return () => clearTimeout(timeout);
  }, [index, isDeleting, text, speed, pause]);

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Displayed animated text */}
      <span className="absolute inset-0">{display}</span>

      {/* Hidden placeholder to keep height/width */}
      <span className="invisible">{text}</span>
    </div>
  );
}
