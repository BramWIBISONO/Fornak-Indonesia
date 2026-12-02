import type { MouseEvent, ReactNode } from 'react';
import { sitePath } from '../content/sitePath';

export type Navigate = (path: string) => void;
export function Link({
  to,
  navigate,
  children,
  className = '',
  onClick,
}: {
  to: string;
  navigate: Navigate;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onClick?.();
    navigate(to);
  };

  return (
    <a href={sitePath(to)} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
