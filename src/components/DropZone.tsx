import React, { useRef, useState, useCallback } from 'react';

interface DropZoneProps {
  onDrop?: (x: number, y: number) => void;
  onDragEnter?: () => void;
  onDragLeave?: () => void;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

interface PointerPosition {
  x: number;
  y: number;
}

export const DropZone: React.FC<DropZoneProps> = ({
  onDrop,
  onDragEnter,
  onDragLeave,
  children,
  style = {},
  className = ''
}) => {
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  const isPointInDropZone = useCallback((x: number, y: number): boolean => {
    if (!dropZoneRef.current) return false;
    
    const rect = dropZoneRef.current.getBoundingClientRect();
    return (
      x >= rect.left &&
      x <= rect.right &&
      y >= rect.top &&
      y <= rect.bottom
    );
  }, []);

  const handlePointerEnter = useCallback((e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.buttons === 1) {
      setIsDragOver(true);
      onDragEnter?.();
    }
    setIsHovered(true);
  }, [onDragEnter]);

  const handlePointerLeave = useCallback((e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.buttons === 1) {
      setIsDragOver(false);
      onDragLeave?.();
    }
    setIsHovered(false);
  }, [onDragLeave]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (e.buttons === 1) {
      const isInZone = isPointInDropZone(e.clientX, e.clientY);
      if (isInZone && !isDragOver) {
        setIsDragOver(true);
        onDragEnter?.();
      } else if (!isInZone && isDragOver) {
        setIsDragOver(false);
        onDragLeave?.();
      }
    }
  }, [isDragOver, isPointInDropZone, onDragEnter, onDragLeave]);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (isDragOver && isPointInDropZone(e.clientX, e.clientY)) {
      const rect = dropZoneRef.current?.getBoundingClientRect();
      if (rect) {
        const relativeX = e.clientX - rect.left;
        const relativeY = e.clientY - rect.top;
        onDrop?.(relativeX, relativeY);
      }
    }
    setIsDragOver(false);
  }, [isDragOver, isPointInDropZone, onDrop]);

  const defaultStyle: React.CSSProperties = {
    minHeight: '200px',
    border: '2px dashed #ccc',
    borderRadius: '8px',
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isDragOver ? '#e8f5e8' : isHovered ? '#f5f5f5' : 'transparent',
    borderColor: isDragOver ? '#4caf50' : '#ccc',
    transition: 'all 0.2s ease',
    position: 'relative'
  };

  return (
    <div
      ref={dropZoneRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{ ...defaultStyle, ...style }}
      className={className}
    >
      {children || (
        <div style={{ 
          color: isDragOver ? '#4caf50' : '#666',
          fontSize: '16px',
          fontWeight: isDragOver ? 'bold' : 'normal'
        }}>
          {isDragOver ? 'Drop here!' : 'Drop zone - drag items here'}
        </div>
      )}
    </div>
  );
};