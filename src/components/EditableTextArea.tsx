import React, { useState, useEffect } from 'react';
import DynamicRichTextEditor from './DynamicRichTextEditor';

interface EditableTextAreaProps {
  initialContent?: string;
  onSave?: (content: string) => void;
  className?: string;
  placeholder?: string;
  readOnly?: boolean;
}

const EditableTextArea: React.FC<EditableTextAreaProps> = ({
  initialContent = '',
  onSave,
  className = '',
  placeholder = 'Click to add text...',
  readOnly = false
}) => {
  const [content, setContent] = useState(initialContent);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setContent(initialContent);
  }, [initialContent]);

  const handleSave = () => {
    setIsEditing(false);
    if (onSave) {
      onSave(content);
    }
  };

  if (readOnly) {
    return (
      <div className={`p-4 rounded-lg border border-gray-200 overflow-auto ${className}`}>
        {content ? (
          <div dangerouslySetInnerHTML={{ __html: content }} />
        ) : (
          <p className="text-gray-400">No comments yet</p>
        )}
      </div>
    );
  }

  if (isEditing) {
    return (
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="absolute inset-0 bg-black opacity-50" onClick={handleSave}></div>
        <div className="bg-white rounded-lg shadow-xl w-[800px] z-50 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Edit Text</h2>
            <button 
              onClick={handleSave}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          <div className="h-[400px] mb-4">
            <DynamicRichTextEditor
              value={content}
              onChange={setContent}
            />
          </div>

          <div className="flex justify-end mt-4 space-x-2">
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-sm text-white bg-blue-500 hover:bg-blue-600 rounded"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`cursor-text p-4 rounded-lg border border-gray-200 hover:border-gray-300 
        transition-colors duration-200 ${className}`}
      onClick={() => setIsEditing(true)}
    >
      {content ? (
        <div dangerouslySetInnerHTML={{ __html: content }} />
      ) : (
        <p className="text-gray-400">{placeholder}</p>
      )}
    </div>
  );
};

export default EditableTextArea; 