import React, { useState, useEffect } from 'react';
import EditableTextArea from './EditableTextArea';

interface PersistentEditableTextAreaProps {
  storageKey: string;
  className?: string;
  placeholder?: string;
  readOnly?: boolean;
  onSave?: (content: string) => void;
  onDelete?: () => void;
}

const PersistentEditableTextArea: React.FC<PersistentEditableTextAreaProps> = ({
  storageKey,
  className = '',
  placeholder,
  readOnly = false,
  onSave,
  onDelete
}) => {
  const [content, setContent] = useState('');

  // Load content from localStorage on mount
  useEffect(() => {
    const savedContent = localStorage.getItem(storageKey);
    if (savedContent) {
      // Directly use the saved content as it's already HTML
      setContent(savedContent);
    }
  }, [storageKey]);

  // Handle content updates
  const handleSave = (newContent: string) => {
    setContent(newContent);
    // Save the HTML content directly
    localStorage.setItem(storageKey, newContent);
    if (onSave) {
      onSave(newContent);
    }
  };

  return (
    <EditableTextArea
      initialContent={content}
      onSave={handleSave}
      className={className}
      placeholder={placeholder}
      readOnly={readOnly}
      onDelete={() => {
        localStorage.removeItem(storageKey);
        setContent('');
        if (onDelete) {
          onDelete();
        }
      }}
    />
  );
};

export default PersistentEditableTextArea; 