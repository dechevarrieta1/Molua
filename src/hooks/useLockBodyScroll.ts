import { useEffect } from 'react';

/**
 * Custom hook to lock body scroll when a modal, lightbox or drawer is active.
 * Prevents background scroll while avoiding horizontal layout shifts by compensating for scrollbar width.
 */
export const useLockBodyScroll = (isLocked: boolean, onEscape?: () => void) => {
  useEffect(() => {
    if (!isLocked) return;

    // Calculate scrollbar width to prevent layout shift
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onEscape) {
        onEscape();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLocked, onEscape]);
};
