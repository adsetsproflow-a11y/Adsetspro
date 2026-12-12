'use client';

import { useEffect } from 'react';

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return target.isContentEditable || Boolean(target.closest('[contenteditable="true"]'));
}

/**
 * Lightweight client-side copy, image-drag, context-menu, and inspect-shortcut deterrents.
 * Leaves inputs, textareas, selects, and contenteditable regions fully functional.
 */
export default function AntiCopyGuard() {
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      if (isEditableElement(e.target)) return;
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      // Block F12 and DevTools / View-Source / Save-Page shortcuts
      if (
        e.key === 'F12' ||
        (ctrlOrMeta && e.shiftKey && (key === 'I' || key === 'J' || key === 'C')) ||
        (ctrlOrMeta && (key === 'U' || key === 'S'))
      ) {
        e.preventDefault();
        return;
      }

      // Allow normal clipboard shortcuts inside editable inputs/textareas
      if (isEditableElement(e.target)) return;

      if (ctrlOrMeta && key === 'C') {
        const selection = window.getSelection()?.toString() || '';
        // Only allow copy when user explicitly highlighted nothing? Block casual bulk page copy
        if (selection.length > 0) {
          e.preventDefault();
        }
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}
