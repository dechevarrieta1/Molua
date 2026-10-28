import React, { useEffect, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on pointer-enabled desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovered = false;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Check if hovering clickable element
      const target = e.target as HTMLElement | null;
      if (target && (target.closest('a') || target.closest('button') || target.getAttribute('role') === 'button' || target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        isHovered = true;
      } else {
        isHovered = false;
      }
    };

    let animationFrameId: number;
    const render = () => {
      // LERP physics for smooth ring lag
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${isHovered ? 1.8 : 1})`;
        cursorRingRef.current.style.borderColor = isHovered ? 'rgba(197, 160, 89, 0.8)' : 'rgba(155, 144, 123, 0.4)';
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Central Cursor Dot */}
      <div
        ref={cursorDotRef}
        className="pointer-events-none fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#C5A059] z-[9999] transition-opacity duration-300 hidden md:block"
        style={{ willChange: 'transform' }}
      />
      {/* Magnetic Outer Ring */}
      <div
        ref={cursorRingRef}
        className="pointer-events-none fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-[#9B907B]/40 z-[9998] transition-[transform,border-color] duration-150 ease-out hidden md:block"
        style={{ willChange: 'transform' }}
      />
    </>
  );
};
