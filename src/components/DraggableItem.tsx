import React, { useRef, useState, useCallback } from 'react';

interface DraggableItemProps {
  id: string;
  children: React.ReactNode;
  onDrag?: (id: string, x: number, y: number) => void;
  onDragStart?: (id: string) => void;
  onDragEnd?: (id: string) => void;
  style?: React.CSSProperties;
}

interface Position {
  x: number;
  y: number;
}

interface DragState {
  isDragging: boolean;
  startPos: Position;
  currentPos: Position;
  offset: Position;
}

export const DraggableItem: React.FC<DraggableItemProps> = ({
  id,
  children,
  onDrag,
  onDragStart,
  onDragEnd,
  style = {}
}) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    startPos: { x: 0, y: 0 },
    currentPos: { x: 0, y: 0 },
    offset: { x: 0, y: 0 }
  });

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (!elementRef.current) return;

    const rect = elementRef.current.getBoundingClientRect();
    const offset = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };

    setDragState({
      isDragging: true,
      startPos: { x: e.clientX, y: e.clientY },
      currentPos: { x: e.clientX, y: e.clientY },
      offset
    });

    elementRef.current.setPointerCapture(e.pointerId);
    onDragStart?.(id);
  }, [id, onDragStart]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragState.isDragging) return;

    const newPos = { x: e.clientX, y: e.clientY };
    setDragState(prev => ({
      ...prev,
      currentPos: newPos
    }));

    onDrag?.(id, newPos.x, newPos.y);
  }, [dragState.isDragging, id, onDrag]);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (!dragState.isDragging || !elementRef.current) return;

    elementRef.current.releasePointerCapture(e.pointerId);
    setDragState(prev => ({
      ...prev,
      isDragging: false
    }));

    onDragEnd?.(id);
  }, [dragState.isDragging, id, onDragEnd]);

  const transform = dragState.isDragging
    ? `translate(${dragState.currentPos.x - dragState.startPos.x}px, ${dragState.currentPos.y - dragState.startPos.y}px)`
    : 'none';

  return (
    <div
      ref={elementRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        cursor: dragState.isDragging ? 'grabbing' : 'grab',
        userSelect: 'none',
        touchAction: 'none',
        transform,
        transition: dragState.isDragging ? 'none' : 'transform 0.2s ease',
        ...style
      }}
    >
      {children}
    </div>
  );
};