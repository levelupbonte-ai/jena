import React from 'react';

interface ProtectedImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  onError?: () => void;
}

export const ProtectedImage: React.FC<ProtectedImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative w-full h-full overflow-hidden',
  loading,
  onError,
}) => {
  return (
    <span
      data-protected-media="true"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className={`block select-none ${containerClassName}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        draggable={false}
        referrerPolicy="no-referrer"
        onError={onError}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className={`pointer-events-none select-none ${className}`}
      />
      <span
        aria-hidden="true"
        data-media-shield="true"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className="absolute inset-0 z-[2] bg-transparent select-none"
      />
    </span>
  );
};
