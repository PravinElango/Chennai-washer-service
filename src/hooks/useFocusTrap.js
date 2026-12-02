import { useEffect } from 'react';

const focusableSelector = [
  'a[href]', 'button:not([disabled])', 'summary',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function useFocusTrap(active, containerRef, onEscape) {
  useEffect(() => {
    const container = containerRef.current;
    if (!active || !container) return undefined;

    const previousFocus = document.activeElement;
    const firstFocusable = container.querySelector(focusableSelector);
    (firstFocusable || container).focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onEscape();
        return;
      }
      if (event.key !== 'Tab') return;

      const items = Array.from(container.querySelectorAll(focusableSelector))
        .filter((item) => item.getClientRects().length > 0);
      if (items.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === container)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, [active, containerRef, onEscape]);
}
