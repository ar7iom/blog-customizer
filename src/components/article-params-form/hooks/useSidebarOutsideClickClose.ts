import { useEffect, type RefObject } from 'react';

type UseSidebarOutsideClickCloseParams = {
  isSidebarOpen: boolean;
  rootRef: RefObject<HTMLDivElement | null>;
  setIsSidebarOpen: (isOpen: boolean) => void;
};

export const useSidebarOutsideClickClose = ({
  isSidebarOpen,
  rootRef,
  setIsSidebarOpen,
}: UseSidebarOutsideClickCloseParams): void => {
  useEffect(() => {
    if (!isSidebarOpen) return;

    const handleOutsideClick = (event: MouseEvent): void => {
      const root = rootRef.current;
      const target = event.target;

      if (!root || !(target instanceof Node)) return;

      if (!root.contains(target)) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick, { capture: true });

    return (): void => {
      document.removeEventListener('mousedown', handleOutsideClick, { capture: true });
    };
  }, [isSidebarOpen, rootRef, setIsSidebarOpen]);
};
