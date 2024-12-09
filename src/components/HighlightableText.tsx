import React, { useState } from 'react';

interface Highlight {
  text: string;
  tooltip: string;
  start: number;
  end: number;
}

interface HighlightableTextProps {
  content: string;
}

const HighlightableText: React.FC<HighlightableTextProps> = ({ content }) => {
  const [text] = useState(content);
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [showHighlightInput, setShowHighlightInput] = useState(false);
  const [selectedText, setSelectedText] = useState({ text: '', start: 0, end: 0 });
  const [tooltipText, setTooltipText] = useState('');
  const [inputPosition, setInputPosition] = useState({ x: 0, y: 0 });

  const handleTextSelection = (e: React.MouseEvent) => {
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) {
      const range = selection.getRangeAt(0);
      const start = range.startOffset;
      const end = range.endOffset;
      
      setSelectedText({
        text: selection.toString(),
        start,
        end
      });
      
      // Position the input near the mouse
      setInputPosition({ 
        x: e.clientX, 
        y: e.clientY 
      });
      
      setShowHighlightInput(true);
    }
  };

  const addHighlight = () => {
    if (tooltipText) {
      setHighlights([...highlights, {
        text: selectedText.text,
        tooltip: tooltipText,
        start: selectedText.start,
        end: selectedText.end
      }]);
      setShowHighlightInput(false);
      setTooltipText('');
      window.getSelection()?.removeAllRanges();
    }
  };

  const renderText = () => {
    let result = [];
    let lastIndex = 0;

    // Sort highlights by start position
    const sortedHighlights = [...highlights].sort((a, b) => a.start - b.start);

    sortedHighlights.forEach((highlight, index) => {
      // Add text before highlight
      if (highlight.start > lastIndex) {
        result.push(text.slice(lastIndex, highlight.start));
      }

      // Add highlighted text
      result.push(
        <span
          key={index}
          className="bg-yellow-200 relative group cursor-pointer"
        >
          {text.slice(highlight.start, highlight.end)}
          <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 
            bg-black text-white px-2 py-1 rounded text-sm opacity-0 
            group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50"
          >
            {highlight.tooltip}
          </span>
        </span>
      );

      lastIndex = highlight.end;
    });

    // Add remaining text
    if (lastIndex < text.length) {
      result.push(text.slice(lastIndex));
    }

    return result;
  };

  return (
    <div className="relative">
      {showHighlightInput && (
        <div 
          className="fixed bg-white border border-gray-300 rounded p-2 z-50 shadow-lg"
          style={{ 
            left: `${inputPosition.x}px`, 
            top: `${inputPosition.y}px` 
          }}
        >
          <input
            type="text"
            value={tooltipText}
            onChange={(e) => setTooltipText(e.target.value)}
            placeholder="Enter tooltip text"
            className="border border-gray-300 rounded px-2 py-1 text-sm"
            autoFocus
          />
          <button
            onClick={addHighlight}
            className="ml-2 bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600"
          >
            Add
          </button>
          <button
            onClick={() => {
              setShowHighlightInput(false);
              setTooltipText('');
              window.getSelection()?.removeAllRanges();
            }}
            className="ml-2 bg-gray-500 text-white px-2 py-1 rounded text-sm hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      )}
      
      <div 
        className="prose max-w-none"
        onMouseUp={handleTextSelection}
      >
        {renderText()}
      </div>
    </div>
  );
};

export default HighlightableText; 