import { memo } from 'react';

interface AlterEgoWordmarkProps {
  className?: string;
  size?: 'header' | 'loading';
}

export const AlterEgoWordmark = memo(function AlterEgoWordmark({
  className = 'ae-wordmark',
  size = 'header',
}: AlterEgoWordmarkProps) {
  const Tag = size === 'header' ? 'h1' : 'div';
  const loadClass = size === 'loading' ? 'ae-load-logo' : className;

  return (
    <Tag className={loadClass}>
      ALTER<span>EGO</span>
    </Tag>
  );
});
