import React, { useState } from 'react';
import { DraggableItem } from './components/DraggableItem';
import { DropZone } from './components/DropZone';

interface DroppedItem {
  id: string;
  x: number;
  y: number;
  content: string;
}

const App: React.FC = () => {
  const [droppedItems, setDroppedItems] = useState<DroppedItem[]>([]);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);

  const handleDragStart = (id: string) => {
    setDraggedItemId(id);
    console.log(`Started dragging: ${id}`);
  };

  const handleDrag = (id: string, x: number, y: number) => {
    console.log(`Dragging ${id} to:`, { x, y });
  };

  const handleDragEnd = (id: string) => {
    setDraggedItemId(null);
    console.log(`Stopped dragging: ${id}`);
  };

  const handleDrop = (x: number, y: number) => {
    if (draggedItemId) {
      const newItem: DroppedItem = {
        id: `dropped-${Date.now()}`,
        x,
        y,
        content: draggedItemId
      };
      setDroppedItems(prev => [...prev, newItem]);
      console.log('Dropped item at:', { x, y });
    }
  };

  const handleDragEnter = () => {
    console.log('Drag entered drop zone');
  };

  const handleDragLeave = () => {
    console.log('Drag left drop zone');
  };

  const sampleItems = [
    { id: 'item-1', content: '📦 Box', color: '#FF6B6B' },
    { id: 'item-2', content: '⭐ Star', color: '#4ECDC4' },
    { id: 'item-3', content: '🎯 Target', color: '#45B7D1' },
    { id: 'item-4', content: '🚀 Rocket', color: '#96CEB4' },
  ];

  return (
    <div style={{ 
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      minHeight: '100vh',
      backgroundColor: '#f0f2f5'
    }}>
      <h1 style={{ 
        textAlign: 'center',
        color: '#333',
        marginBottom: '30px'
      }}>
        Custom Drag & Drop with Pointer Events
      </h1>
      
      <div style={{ 
        display: 'flex',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ color: '#666', marginBottom: '15px' }}>Draggable Items</h2>
          <div style={{ 
            display: 'grid',
            gap: '10px',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))'
          }}>
            {sampleItems.map(item => (
              <DraggableItem
                key={item.id}
                id={item.id}
                onDragStart={handleDragStart}
                onDrag={handleDrag}
                onDragEnd={handleDragEnd}
                style={{
                  padding: '15px',
                  backgroundColor: item.color,
                  borderRadius: '8px',
                  textAlign: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  zIndex: draggedItemId === item.id ? 1000 : 1
                }}
              >
                {item.content}
              </DraggableItem>
            ))}
          </div>
        </div>
        
        <div style={{ flex: 1 }}>
          <h2 style={{ color: '#666', marginBottom: '15px' }}>Drop Zone</h2>
          <DropZone
            onDrop={handleDrop}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            style={{ minHeight: '300px' }}
          >
            {droppedItems.length === 0 ? (
              <div>Drag items here to drop them!</div>
            ) : (
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                {droppedItems.map(item => (
                  <div
                    key={item.id}
                    style={{
                      position: 'absolute',
                      left: item.x - 40,
                      top: item.y - 20,
                      padding: '8px 12px',
                      backgroundColor: '#333',
                      color: 'white',
                      borderRadius: '4px',
                      fontSize: '14px',
                      pointerEvents: 'none',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}
                  >
                    {item.content}
                  </div>
                ))}
              </div>
            )}
          </DropZone>
        </div>
      </div>

      <div style={{ 
        marginTop: '30px',
        padding: '15px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ color: '#666', marginTop: 0 }}>Instructions:</h3>
        <ul style={{ color: '#666', lineHeight: 1.6 }}>
          <li>Click and drag any of the colored items using pointer events</li>
          <li>Drop them into the drop zone on the right</li>
          <li>The drop zone will highlight when you drag over it</li>
          <li>Check the browser console for drag event logs</li>
          <li>Items use custom pointer-based drag implementation, not native HTML5 drag & drop</li>
        </ul>
      </div>
    </div>
  );
};

export default App;