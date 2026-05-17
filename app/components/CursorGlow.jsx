"use client";

import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div>
      <div
        className="pointer-events-none fixed left-0 top-0 z-50 h-24 w-24 rounded-full bg-gold/20 blur-3xl transition-transform duration-150"
        style={{ transform: `translate3d(${position.x - 96}px, ${position.y - 96}px, 0)` }}
      />
      <div
        className="pointer-events-none fixed left-0 top-0 z-50 h-12 w-12 rounded-full bg-white/20 shadow-[0_0_40px_rgba(255,255,255,0.35)] transition-transform duration-150"
        style={{ transform: `translate3d(${position.x - 32}px, ${position.y - 32}px, 0)` }}
      />
    </div>
  );
}
