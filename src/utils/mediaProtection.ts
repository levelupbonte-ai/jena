export interface ShortcutKeyLike {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
}

export function isEditableElement(target: EventTarget | null): boolean {
  if (!target || typeof target !== 'object') {
    return false;
  }
  const el = target as { tagName?: string; isContentEditable?: boolean };
  if (el.isContentEditable) {
    return true;
  }
  const tag = (el.tagName ?? '').toUpperCase();
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

export function shouldBlockMediaShortcut(event: ShortcutKeyLike): boolean {
  const key = event.key.toLowerCase();
  const hasModifier = event.ctrlKey || event.metaKey;

  if (key === 'f12' || key === 'printscreen') {
    return true;
  }

  if (hasModifier && (key === 's' || key === 'u' || key === 'p')) {
    return true;
  }

  if (hasModifier && event.shiftKey && (key === 'i' || key === 'j' || key === 'c' || key === 's')) {
    return true;
  }

  return false;
}

export function installMediaProtection(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const handleContextMenu = (e: MouseEvent) => {
    if (isEditableElement(e.target)) {
      return;
    }
    e.preventDefault();
  };

  const handleDragStart = (e: DragEvent) => {
    const target = e.target as HTMLElement | null;
    if (
      !target ||
      target.tagName === 'IMG' ||
      target.tagName === 'VIDEO' ||
      Boolean(target.closest?.('[data-protected-media="true"]'))
    ) {
      e.preventDefault();
    }
  };

  const handleCopy = (e: ClipboardEvent) => {
    if (isEditableElement(e.target)) {
      return;
    }
    e.preventDefault();
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (isEditableElement(e.target) && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') {
      return;
    }

    if (shouldBlockMediaShortcut(e)) {
      e.preventDefault();
      if (e.key.toLowerCase() === 'printscreen') {
        document.documentElement.classList.add('media-shield-flash');
        window.setTimeout(() => {
          document.documentElement.classList.remove('media-shield-flash');
        }, 1200);
      }
    }
  };

  document.addEventListener('contextmenu', handleContextMenu, { capture: true });
  document.addEventListener('dragstart', handleDragStart, { capture: true });
  document.addEventListener('copy', handleCopy, { capture: true });
  window.addEventListener('keydown', handleKeyDown, { capture: true });

  return () => {
    document.removeEventListener('contextmenu', handleContextMenu, { capture: true });
    document.removeEventListener('dragstart', handleDragStart, { capture: true });
    document.removeEventListener('copy', handleCopy, { capture: true });
    window.removeEventListener('keydown', handleKeyDown, { capture: true });
    document.documentElement.classList.remove('media-shield-flash');
  };
}
