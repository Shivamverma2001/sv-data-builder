import React, { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface HighlightedTextProps {
  text: string;
  comment: string;
  color?: string;
  onCommentChange?: (newComment: string) => void;
  onDelete?: () => void;
}

const HighlightedText: React.FC<HighlightedTextProps> = ({
  text,
  comment,
  color = 'yellow',
  onCommentChange,
  onDelete
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentComment, setCurrentComment] = useState(comment);

  const handleCommentSave = () => {
    onCommentChange?.(currentComment);
    setIsEditing(false);
  };

  return (
    <Popover>
      <PopoverTrigger>
        <span 
          style={{ 
            backgroundColor: `${color}50`,
            padding: '0 2px',
            borderRadius: '2px',
            cursor: 'pointer'
          }}
        >
          {text}
        </span>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        {isEditing ? (
          <div className="space-y-2">
            <textarea
              value={currentComment}
              onChange={(e) => setCurrentComment(e.target.value)}
              className="w-full p-2 border rounded"
              rows={3}
            />
            <div className="flex justify-end space-x-2">
              <button 
                onClick={() => setIsEditing(false)}
                className="px-2 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
              >
                Cancel
              </button>
              <button 
                onClick={handleCommentSave}
                className="px-2 py-1 text-sm text-white bg-blue-500 hover:bg-blue-600 rounded"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <p>{comment}</p>
            <div className="flex justify-end space-x-2">
              <button 
                onClick={() => setIsEditing(true)}
                className="px-2 py-1 text-sm text-blue-500 hover:bg-blue-50 rounded"
              >
                Edit
              </button>
              <button 
                onClick={onDelete}
                className="px-2 py-1 text-sm text-red-500 hover:bg-red-50 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default HighlightedText; 