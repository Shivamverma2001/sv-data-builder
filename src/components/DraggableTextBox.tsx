import React, { useState } from 'react';
import { Rnd } from 'react-rnd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashAlt } from '@fortawesome/free-solid-svg-icons';

interface DraggableTextBoxProps {
  id: string;
  initialText: string;
  position?: { x: number; y: number };
  onDelete: (id: string) => void;
  onTextChange: (text: string) => void;
  onPositionChange?: (position: { x: number; y: number }) => void;
}

const DraggableTextBox: React.FC<DraggableTextBoxProps> = ({
  id,
  initialText,
  position,
  onDelete,
  onTextChange,
  onPositionChange
}) => {
  const [text, setText] = useState(initialText);
  const [isEditing, setIsEditing] = useState(false);

  return (
    <Rnd
      default={{
        x: position?.x || 100,
        y: position?.y || 100,
        width: 200,
        height: 100,
      }}
      minWidth={100}
      minHeight={50}
      bounds="parent"
      onDragStop={(e, d) => {
        onPositionChange?.({ x: d.x, y: d.y });
      }}
    >
      <div className="relative w-full h-full group bg-white">
        <button
          className="absolute top-2 right-2 bg-transparent text-red-500 rounded-full w-1 h-1 
            flex items-center justify-center hover:scale-110 transition-all duration-300 
            opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => onDelete?.(id)}
        >
          <FontAwesomeIcon icon={faTrashAlt} />
        </button>
        
        {isEditing ? (
          <textarea
            className="w-full h-full p-2 border border-blue-500 resize-none focus:outline-none bg-white"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              onTextChange(e.target.value);
            }}
            onBlur={() => setIsEditing(false)}
            placeholder="Enter text here"
            autoFocus
          />
        ) : (
          <div
            className="w-full h-full p-2 cursor-text border border-transparent hover:border-gray-300"
            onClick={() => setIsEditing(true)}
          >
            {text || <span className="text-gray-400">Enter text here</span>}
          </div>
        )}
      </div>
    </Rnd>
  );
};

export default DraggableTextBox; 