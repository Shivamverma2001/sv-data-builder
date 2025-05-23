import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/router";
import PortfolioAllocation from "../../widgets/PortfolioAllocation"; // Import PortfolioAllocation widget
import CoverSlide from '../../widgets/CoverSlide';
import PerformancePreview from "../../widgets/PerformancePreview";
import Disclaimers from "../../widgets/Disclaimers";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashAlt, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { StrictMode } from 'react';

import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"; // Add these imports
import DropDownDemo from "../../components/ui/DropDownDemo";
import ContextMenu from "@/components/ui/ContextMenu";
import slides from "../../data/slides";
import dropdownOptions from "../../config/dropdownOptions";
import { handleDropdownSelect as dropdownHandler } from '@/utils/dropdownHandlers';
import BlankSlide from "../../widgets/BlankSlide";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ensureHeaderFooterDefaults } from "@/utils/ensureDefaults";


// Create a memoized slide item component
const SlideItem = React.memo(({ slide, isSelected, onSelect, newSlideSelections }) => {
  const blankSlideCount = slide.filterKey === 'blankSlide' 
    ? newSlideSelections.filter(key => key === 'blankSlide').length 
    : 0;

  const handleIncrement = (e) => {
    e.stopPropagation();
    onSelect('blankSlide', 'increment');
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    onSelect('blankSlide', 'decrement');
  };

  return (
    <li className="flex items-center space-x-2">
      <div className="relative flex items-center">
        {slide.filterKey === 'blankSlide' ? (
          <div className="flex items-center space-x-4 px-4 py-2 bg-blue-50 rounded-md">
            <span className="text-gray-700">Blank Slide</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleDecrement}
                disabled={blankSlideCount <= 0}
                className={`w-8 h-8 rounded-full flex items-center justify-center
                  ${blankSlideCount <= 0 
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                  }`}
              >
                -
              </button>
              <span className="w-8 text-center">{blankSlideCount}</span>
              <button
                onClick={handleIncrement}
                className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 
                  hover:bg-blue-200 flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>
        ) : (
          <>
            <input
              type="checkbox"
              id={`new-${slide.filterKey}`}
              checked={isSelected}
              onChange={() => onSelect(slide.filterKey)}
              className="peer h-5 w-5 text-blue-600 border-gray-300 rounded 
                focus:ring-blue-500 transition-all duration-200 ease-in-out
                cursor-pointer"
            />
            <label 
              htmlFor={`new-${slide.filterKey}`} 
              className="ml-2 text-xl font-medium text-gray-700 cursor-pointer 
                select-none transition-colors duration-200 ease-in-out 
                hover:text-gray-900 peer-checked:text-blue-600"
            >
              {slide.title}
            </label>
          </>
        )}
      </div>
    </li>
  );
});

// Create a memoized modal component
const AddSlideModal = React.memo(({ 
  isOpen, 
  onClose, 
  availableSlides, 
  selections, 
  onSelectionChange, 
  onAddSlides 
}) => (
  <Dialog open={isOpen} onOpenChange={onClose}>
    <DialogContent className="sm:max-w-[750px]">
      <DialogHeader>
        <DialogTitle className="text-3xl font-bold">Add New Slides</DialogTitle>
      </DialogHeader>
      <div className="mt-4 ml-2">
        <ul className="grid grid-cols-2 gap-4">
          {availableSlides.map((slide) => (
            <SlideItem
              key={slide.id}
              slide={slide}
              isSelected={selections.includes(slide.filterKey)}
              onSelect={onSelectionChange}
              newSlideSelections={selections}
            />
          ))}
        </ul>
        {availableSlides.length === 0 && (
          <div className="text-center text-gray-500 py-4">
            All available slides have been added
          </div>
        )}
      </div>
      <div className="flex justify-end space-x-2 mt-4">
        <button
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border 
            border-gray-300 rounded-md hover:bg-gray-50 transition-colors 
            duration-200 ease-in-out focus:outline-none focus:ring-2 
            focus:ring-offset-2 focus:ring-blue-500"
          onClick={onClose}
        >
          Cancel
        </button>
        <button
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 
            rounded-md hover:bg-blue-700 transition-colors duration-200 
            ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 
            focus:ring-blue-500"
          onClick={onAddSlides}
        >
          Apply
        </button>
      </div>
    </DialogContent>
  </Dialog>
));

const EditorPage = () => {
  const router = useRouter();
  const { selectedItems } = router.query;
  const selectedItemsArray = Array.isArray(selectedItems) ? selectedItems : selectedItems?.split(",") || [];
  const [globalFont, setGlobalFont] = useState("Raleway");
  const [textBoxes, setTextBoxes] = useState({});
  const fileInputRef = useRef(null);

  // Add these useEffects for loading stored data
  useEffect(() => {
    // Load font family from localStorage
    const savedFont = localStorage.getItem('globalFont');
    if (savedFont) {
      setGlobalFont(savedFont);
    }

    // Load text boxes from localStorage
    const savedTextBoxes = localStorage.getItem('slideTextBoxes');
    if (savedTextBoxes) {
      setTextBoxes(JSON.parse(savedTextBoxes));
    }
  }, []);

  // Save font family when it changes
  useEffect(() => {
    localStorage.setItem('globalFont', globalFont);
  }, [globalFont]);

  // Save text boxes when they change
  useEffect(() => {
    localStorage.setItem('slideTextBoxes', JSON.stringify(textBoxes));
  }, [textBoxes]);

  const handleDeleteTextBox = (slideId, textBoxId) => {
    setTextBoxes(prev => {
      const updatedTextBoxes = { ...prev };
      
      // Filter out the deleted text box
      updatedTextBoxes[slideId] = (prev[slideId] || []).filter(box => box.id !== textBoxId);
      
      // If the slide has no more text boxes, remove the slide entry completely
      if (updatedTextBoxes[slideId].length === 0) {
        delete updatedTextBoxes[slideId];
      }

      // Save to localStorage immediately
      localStorage.setItem('slideTextBoxes', JSON.stringify(updatedTextBoxes));
      return updatedTextBoxes;
    });
  };
  
  // State to manage the currently selected slide
  const [currentSlide, setCurrentSlide] = useState(null);
  const [currentSlides, setCurrentSlides] = useState([]);

  // State to manage the layouts for each slide (keyed by slide ID)
  const [slideLayouts, setSlideLayouts] = useState(
    slides.reduce((acc, slide) => {
      acc[slide.id] = slide.layouts[0].layout; // Default to the first layout for each slide
      return acc;
    }, {})
  );

  const handleFontChange = (value) => {
    const newFont = value.split(':')[1]; // Extract font name from "font:Arial"
    setGlobalFont(newFont);
  };

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLayoutbarOpen, setIsLayoutbarOpen] = useState(true);

  const isInitialMount = useRef(true);

  useEffect(() => {
    // Check if there are selected items from the URL
    if (selectedItemsArray.length > 0 && isInitialMount.current) {
      const filteredSlides = slides.filter(
        (slide) => selectedItemsArray.includes(slide.filterKey) || slide.id === 1
      );
      setCurrentSlides(filteredSlides);
      setCurrentSlide(filteredSlides[0] || null);
      localStorage.setItem('currentSlides', JSON.stringify(filteredSlides));
      isInitialMount.current = false;
    } else {
      // On refresh or subsequent loads, try to get slides from localStorage
      const storedSlides = localStorage.getItem('currentSlides');
      if (storedSlides) {
        const parsedSlides = JSON.parse(storedSlides);
        setCurrentSlides(parsedSlides);
        setCurrentSlide(parsedSlides[0] || null);
      } else if (selectedItemsArray.length > 0) {
        // If no stored slides but we have URL parameters
        const filteredSlides = slides.filter(
          (slide) => selectedItemsArray.includes(slide.filterKey) || slide.id === 1
        );
        setCurrentSlides(filteredSlides);
        setCurrentSlide(filteredSlides[0] || null);
        localStorage.setItem('currentSlides', JSON.stringify(filteredSlides));
      }
    }
  }, []); // Add selectedItemsArray as dependency

  // Add another useEffect to save changes when currentSlides updates
  useEffect(() => {
    if (currentSlides.length > 0) {
      localStorage.setItem('currentSlides', JSON.stringify(currentSlides));
    }
  }, [currentSlides]);

  // Function to render widgets dynamically based on layout
  const renderWidget = (widget, renderLayout) => {
    // Find the current layout object from currentSlide
    const currentLayoutObj = currentSlide?.layouts.find(l => l.layout === renderLayout);
    
    switch (widget.widgetType) {
      case "portfolioAllocation":
        return <PortfolioAllocation 
          layout={renderLayout}
          backgroundColor={currentLayoutObj?.backgroundColor}
          backgroundImage={currentLayoutObj?.backgroundImage}
        />;
      case "coverSlide":
        return <CoverSlide 
          layout={renderLayout}
          coverData={coverSlideData}
          backgroundImage={currentLayoutObj?.backgroundImage}
          backgroundColor={currentLayoutObj?.backgroundColor}
        />;
      case "performancePreview":
        return <PerformancePreview 
          layout={renderLayout}
          backgroundColor={currentLayoutObj?.backgroundColor}
          backgroundImage={currentLayoutObj?.backgroundImage}
        />;
      case "disclaimers":
        return <Disclaimers 
          layout={renderLayout}
          backgroundColor={currentLayoutObj?.backgroundColor}
          backgroundImage={currentLayoutObj?.backgroundImage}
        />;
      case "blank":
        return <BlankSlide
          text={blankSlideData[currentSlide.id]?.text || ""}
          setText={t => setBlankSlideData(d => ({ ...d, [currentSlide.id]: { ...d[currentSlide.id], text: t } }))}
          title={blankSlideData[currentSlide.id]?.title !== undefined ? blankSlideData[currentSlide.id].title : "Create Your Slide"}
          setTitle={t => setBlankSlideData(d => ({ ...d, [currentSlide.id]: { ...d[currentSlide.id], title: t } }))}
          uploadedFile={blankSlideData[currentSlide.id]?._uploadedFileObj || blankSlideData[currentSlide.id]?.uploadedFile || null}
          setUploadedFile={f => {
            setBlankSlideData(d => {
              // If f is a File, store metadata for persistence, but keep File in memory
              if (f instanceof File) {
                return {
                  ...d,
                  [currentSlide.id]: {
                    ...d[currentSlide.id],
                    _uploadedFileObj: f, // in-memory only
                    uploadedFile: { name: f.name, size: f.size, type: f.type }
                  }
                };
              } else {
                // f is metadata or null
                const newData = { ...d };
                if (f === null) {
                  if (newData[currentSlide.id]) {
                    delete newData[currentSlide.id]._uploadedFileObj;
                    newData[currentSlide.id].uploadedFile = null;
                  }
                } else {
                  if (!newData[currentSlide.id]) newData[currentSlide.id] = {};
                  newData[currentSlide.id].uploadedFile = f;
                }
                return newData;
              }
            });
          }}
          previewUrl={blankSlideData[currentSlide.id]?.previewUrl || null}
          setPreviewUrl={u => setBlankSlideData(d => ({ ...d, [currentSlide.id]: { ...d[currentSlide.id], previewUrl: u } }))}
          isEditingTitle={blankSlideData[currentSlide.id]?.isEditingTitle || false}
          setIsEditingTitle={b => setBlankSlideData(d => ({ ...d, [currentSlide.id]: { ...d[currentSlide.id], isEditingTitle: b } }))}
          isDragOver={blankSlideData[currentSlide.id]?.isDragOver || false}
          setIsDragOver={b => setBlankSlideData(d => ({ ...d, [currentSlide.id]: { ...d[currentSlide.id], isDragOver: b } }))}
          fileInputRef={fileInputRef}
          backgroundColor={currentLayoutObj?.backgroundColor}
          backgroundImage={currentLayoutObj?.backgroundImage}
        />;
      case 'highlight':
        if (val === 'start') {
          setIsHighlighting(true);
          document.body.style.cursor = 'text';
        }
        break;
      default:
        return null;
    }
  };

  // Function to handle layout change for a specific slide
  const handleLayoutChange = (slideId, newLayout) => {
    setSlideLayouts((prevLayouts) => {
      const updatedLayouts = {
        ...prevLayouts,
        [slideId]: newLayout,
      };
      // Save to localStorage whenever layouts change
      localStorage.setItem('slideLayouts', JSON.stringify(updatedLayouts));
      return updatedLayouts;
    });
  };

  // Function to handle slide deletion
  const handleDeleteSlide = (slideId) => {
    // Update currentSlides by filtering out the deleted slide
    setCurrentSlides((prevSlides) => {
      const updatedSlides = prevSlides.filter((slide) => slide.id !== slideId);

      // If the deleted slide was the current slide, update the current slide
      if (currentSlide && currentSlide.id === slideId) {
        setCurrentSlide(updatedSlides.length > 0 ? updatedSlides[0] : null);
      }

      return updatedSlides;
    });

    // Update slideLayouts to remove the deleted slide's layouts
    setSlideLayouts((prevLayouts) => {
      const newLayouts = { ...prevLayouts };
      delete newLayouts[slideId]; // Remove layout for deleted slide
      return newLayouts;
    });
  };

  // Function to handle drag end
  const handleOnDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(currentSlides);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setCurrentSlides(items);
  };

  const [isAddSlideModalOpen, setIsAddSlideModalOpen] = useState(false);
  const [newSlideSelections, setNewSlideSelections] = useState([]);

  // Memoize available slides
  const availableSlides = React.useMemo(() => 
    slides.filter(slide => 
      !currentSlides.some(currentSlide => currentSlide.filterKey === slide.filterKey)
    ),
    [slides, currentSlides]
  );

  // Memoize handlers
  const handleSelectionChange = useCallback((filterKey, action) => {
    setNewSlideSelections(prev => {
      if (filterKey === 'blankSlide') {
        if (action === 'increment') {
          return [...prev, filterKey];
        } else if (action === 'decrement') {
          const index = prev.lastIndexOf(filterKey);
          if (index !== -1) {
            return [...prev.slice(0, index), ...prev.slice(index + 1)];
          }
        }
        return prev;
      } else {
        // Handle other slides as before
        const isSelected = prev.includes(filterKey);
        return isSelected 
          ? prev.filter(key => key !== filterKey)
          : [...prev, filterKey];
      }
    });
  }, []);

  const handleAddSlides = useCallback(() => {
    const newSlides = [];
    
    // Process selected slides
    slides.forEach(slide => {
      if (newSlideSelections.includes(slide.filterKey)) {
        if (slide.filterKey === 'blankSlide') {
          // Count how many times blankSlide is selected
          const blankSlideCount = newSlideSelections.filter(key => key === 'blankSlide').length;
          
          // Add multiple blank slides with unique IDs
          for (let i = 0; i < blankSlideCount; i++) {
            const newBlankSlide = {
              ...slide,
              id: Math.max(...currentSlides.map(s => s.id), ...newSlides.map(s => s.id)) + i + 1,
              layouts: slide.layouts.map(layout => ({
                ...layout,
                elements: layout.elements.map(element => ({ ...element }))
              }))
            };
            newSlides.push(newBlankSlide);
          }
        } else if (!currentSlides.some(currentSlide => currentSlide.filterKey === slide.filterKey)) {
          // Handle non-blank slides as before
          newSlides.push({
            ...slide,
            id: Math.max(...currentSlides.map(s => s.id), ...newSlides.map(s => s.id)) + 1,
            layouts: slide.layouts.map(layout => ({
              ...layout,
              elements: layout.elements.map(element => ({ ...element }))
            }))
          });
        }
      }
    });

    setCurrentSlides(prevSlides => {
      const updatedSlides = [...prevSlides, ...newSlides];
      return updatedSlides.sort((a, b) => {
        if (a.id === 1) return -1;
        if (b.id === 1) return 1;
        return 0;
      });
    });
    
    const newLayoutsEntries = newSlides.map(slide => [
      slide.id,
      slide.layouts[0].layout
    ]);
    
    setSlideLayouts(prevLayouts => ({
      ...prevLayouts,
      ...Object.fromEntries(newLayoutsEntries)
    }));

    setIsAddSlideModalOpen(false);
    setNewSlideSelections([]);
  }, [newSlideSelections, slides, currentSlides]);

  // Add this inside your DragDropContext component, after the existing slides mapping
  const addSlideButton = (
    <div 
      className="mt-4 p-2 bg-white w-[200px] h-[141px] cursor-pointer rounded-lg 
        shadow-md hover:shadow-lg transition-all duration-300 ease-in-out
        flex items-center justify-center"
      onClick={() => setIsAddSlideModalOpen(true)}
    >
      <div className="text-center">
        <div className="text-4xl text-gray-400 mb-2">+</div>
        <div className="text-sm text-gray-600">Add Slide</div>
      </div>
    </div>
  );

  // Add new state for text selection menu
  const [textSelectionMenu, setTextSelectionMenu] = useState({ visible: false, x: 0, y: 0 });

  // Modify the handleContextMenu function
  const handleContextMenu = (e) => {
    e.preventDefault();
    const selection = window.getSelection();
    const selectedText = selection?.toString().trim();

    if (selectedText) {
      // Show text selection menu
      setTextSelectionMenu({
        visible: true,
        x: e.clientX,
        y: e.clientY
      });
      setContextMenu({ visible: false, x: 0, y: 0 });
    } else {
      // Show regular context menu
      setContextMenu({
        visible: true,
        x: e.clientX,
        y: e.clientY
      });
      setTextSelectionMenu({ visible: false, x: 0, y: 0 });
    }
  };

  // Add new component for text selection menu
  const TextSelectionMenu = ({ x, y, onClose }) => {
    const menuStyle = {
      position: 'fixed',
      top: `${y}px`,
      left: `${x}px`,
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      padding: '8px',
      zIndex: 1000,
    };

    const handleHighlight = () => {
      const selection = window.getSelection();
      const text = selection?.toString().trim();
      
      if (text) {
        const highlightId = Date.now().toString();
        const range = selection.getRangeAt(0);
        let currentElement = range.commonAncestorContainer;
        if (currentElement.nodeType === Node.TEXT_NODE) {
          currentElement = currentElement.parentElement;
        }
        
        while (currentElement && !currentElement.classList?.contains('bg-white')) {
          currentElement = currentElement.parentElement;
        }
        
        if (!currentElement) {
          alert('Please select text within the current slide');
          return;
        }

        const highlightedContent = document.createElement('span');
        highlightedContent.dataset.highlightId = highlightId;
        highlightedContent.className = 'highlighted-text';
        highlightedContent.style.backgroundColor = '#ffeb3b50';
        highlightedContent.style.padding = '0 2px';
        highlightedContent.style.borderRadius = '2px';
        highlightedContent.style.cursor = 'pointer';

        try {
          range.surroundContents(highlightedContent);
          
          // Show comment box
          setCommentBox({
            visible: true,
            x: x + 20,
            y: y,
            highlightId,
            text,
            isEditing: false,
            element: highlightedContent
          });

          // Add click handler to the highlighted content
          highlightedContent.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const comment = highlights[currentSlide.id]?.[highlightId]?.comment;
            
            setHighlightContextMenu({
              visible: true,
              x: e.clientX,
              y: e.clientY,
              highlightId,
              text,
              comment
            });
          });

        } catch (error) {
          console.error('Failed to highlight text:', error);
        }
      }
      onClose();
    };

    return (
      <div style={menuStyle}>
        <button
          onClick={handleHighlight}
          className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left rounded"
        >
          Highlight Text
        </button>
      </div>
    );
  };

  // Add these states at the top of your component
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0 });

  // Add handler for dropdown selections
  const handleDropdownSelect = (value) => {
    const [type, val] = value.split(':');
    
    dropdownHandler({
      type,
      val,
      setGlobalFont,
      setCurrentSlides,
      setCurrentSlide,
      currentSlide
    });
  };

  // Add this useEffect to handle state updates
  useEffect(() => {
    if (currentSlide && currentSlides.length > 0) {
      localStorage.setItem('currentSlides', JSON.stringify(currentSlides));
    }
  }, [currentSlide, currentSlides]);

  const [isHighlighting, setIsHighlighting] = useState(false);
  const [highlights, setHighlights] = useState({});

  useEffect(() => {
    const savedHighlights = localStorage.getItem('slideHighlights');
    if (savedHighlights) {
      setHighlights(JSON.parse(savedHighlights));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('slideHighlights', JSON.stringify(highlights));
  }, [highlights]);

  useEffect(() => {
    if (!currentSlide) return;

    const addedSpans = []; // Keep track of added spans
    const slideHighlights = highlights[currentSlide.id] || {};
    
    // First, remove any existing highlights from other slides
    document.querySelectorAll('.highlighted-text').forEach(span => {
      const parent = span.parentNode;
      if (parent) {
        while (span.firstChild) {
          parent.insertBefore(span.firstChild, span);
        }
        parent.removeChild(span);
      }
    });

    // Only add highlights for the current slide
    Object.entries(slideHighlights).forEach(([highlightId, highlight]) => {
      const slideContent = document.querySelector(`[data-slide-id="${currentSlide.id}"]`);
      if (!slideContent) return;

      const textNodes = document.evaluate(
        `//text()[contains(., '${highlight.text}')]`,
        slideContent,
        null,
        XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
        null
      );

      for (let i = 0; i < textNodes.snapshotLength; i++) {
        const textNode = textNodes.snapshotItem(i);
        // Make sure the text node is within the current slide's content
        if (!slideContent.contains(textNode)) continue;

        const span = document.createElement('span');
        span.dataset.highlightId = highlightId;
        span.dataset.slideId = currentSlide.id.toString();
        span.className = 'highlighted-text';
        span.style.backgroundColor = highlight.color;
        span.style.padding = '0 2px';
        span.style.borderRadius = '2px';
        span.style.cursor = 'pointer';

        // Add hover functionality
        span.addEventListener('mouseenter', () => {
          const tooltip = document.createElement('div');
          const tooltipId = `tooltip-${Date.now()}`;
          tooltip.id = tooltipId;
          tooltip.className = 'highlight-tooltip';
          tooltip.innerHTML = `
            <p>${highlight.comment}</p>
          `;
          tooltip.style.position = 'absolute';
          tooltip.style.backgroundColor = 'white';
          tooltip.style.padding = '8px';
          tooltip.style.borderRadius = '4px';
          tooltip.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
          tooltip.style.zIndex = '1000';
          
          const rect = span.getBoundingClientRect();
          tooltip.style.left = `${rect.left}px`;
          tooltip.style.top = `${rect.bottom + 8}px`;
          
          document.body.appendChild(tooltip);
          span.dataset.tooltipId = tooltipId;
        });

        span.addEventListener('mouseleave', () => {
          const tooltipId = span.dataset.tooltipId;
          if (tooltipId) {
            const tooltip = document.getElementById(tooltipId);
            if (tooltip) tooltip.remove();
          }
        });

        // Add click handler to show the context menu
        span.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const comment = highlights[currentSlide.id]?.[highlightId]?.comment;
          
          setHighlightContextMenu({
            visible: true,
            x: e.clientX,
            y: e.clientY,
            highlightId: span.dataset.highlightId,
            text: span.textContent,
            comment
          });
        });

        const range = document.createRange();
        range.selectNode(textNode);
        range.surroundContents(span);
        addedSpans.push(span);
      }
    });

    // Cleanup function
    return () => {
      addedSpans.forEach(span => {
        if (span.parentNode) {
          const parent = span.parentNode;
          while (span.firstChild) {
            parent.insertBefore(span.firstChild, span);
          }
          parent.removeChild(span);
        }
      });
    };
  }, [currentSlide, highlights]); // Add dependencies

  // Add this useEffect to handle highlighting
  useEffect(() => {
    if (!isHighlighting || !currentSlide) return;

    const handleMouseUp = () => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed) return;

      const range = selection.getRangeAt(0);
      const text = selection.toString();
      
      if (text.trim()) {
        const comment = prompt('Add a comment for this highlight:');
        if (comment) {
          const highlightId = Date.now().toString();
          const highlightedContent = document.createElement('span');
          highlightedContent.dataset.highlightId = highlightId;
          highlightedContent.className = 'highlighted-text';
          highlightedContent.style.backgroundColor = '#ffeb3b50';
          highlightedContent.style.padding = '0 2px';
          highlightedContent.style.borderRadius = '2px';
          highlightedContent.style.cursor = 'pointer';

          try {
            range.surroundContents(highlightedContent);
            // Store highlight in state with slide ID
            setHighlights(prev => ({
              ...prev,
              [currentSlide.id]: {
                ...(prev[currentSlide.id] || {}),
                [highlightId]: {
                  text,
                  comment,
                  color: '#ffeb3b50'
                }
              }
            }));
          } catch (error) {
            console.error('Failed to highlight text:', error);
          }
        }
      }

      setIsHighlighting(false);
      document.body.style.cursor = 'default';
      selection.removeAllRanges();
    };

    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, [isHighlighting, currentSlide]);

  // First, add a new state for the comment box
  const [commentBox, setCommentBox] = useState({
    visible: false,
    x: 0,
    y: 0,
    text: '',
    highlightId: null,
    isEditing: false
  });

  // Add the CommentBox component
  const CommentBox = ({ x, y, onSave, onClose, initialComment = '', isEditing = false }) => {
    const [comment, setComment] = useState(initialComment);
    const inputRef = useRef(null);

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, []);

    const handleCancel = () => {
      if (!isEditing && commentBox.element) {
        const parent = commentBox.element.parentNode;
        if (parent) {
          while (commentBox.element.firstChild) {
            parent.insertBefore(commentBox.element.firstChild, commentBox.element);
          }
          parent.removeChild(commentBox.element);
        }
      }
      onClose();
    };

    return (
      <div 
        style={{
          position: 'fixed',
          top: `${y}px`,
          left: `${x}px`,
          zIndex: 1000,
        }}
        className="bg-white rounded-lg shadow-lg p-4 w-[300px]"
      >
        <textarea
          ref={inputRef}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Add your comment here..."
          className="w-full h-24 p-2 border rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex justify-end space-x-2">
          <button
            onClick={handleCancel}
            className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(comment)}
            className="px-3 py-1 text-sm text-white bg-blue-500 hover:bg-blue-600 rounded"
          >
            {isEditing ? 'Update' : 'Save'}
          </button>
        </div>
      </div>
    );
  };

  // Add the comment box save handler
  const handleCommentSave = (comment) => {
    const { highlightId, text, isEditing } = commentBox;
    
    setHighlights(prev => ({
      ...prev,
      [currentSlide.id]: {
        ...(prev[currentSlide.id] || {}),
        [highlightId]: {
          text,
          comment,
          color: '#ffeb3b50'
        }
      }
    }));

    // Save to localStorage
    const updatedHighlights = {
      ...highlights,
      [currentSlide.id]: {
        ...(highlights[currentSlide.id] || {}),
        [highlightId]: {
          text,
          comment,
          color: '#ffeb3b50'
        }
      }
    };
    localStorage.setItem('slideHighlights', JSON.stringify(updatedHighlights));

    setCommentBox({ visible: false, x: 0, y: 0, highlightId: null, text: '', isEditing: false });
  };

  // Add a new state for the highlight context menu
  const [highlightContextMenu, setHighlightContextMenu] = useState({
    visible: false,
    x: 0,
    y: 0,
    highlightId: null,
    text: '',
    comment: ''
  });

  // Add the HighlightContextMenu component
  const HighlightContextMenu = ({ x, y, onEdit, onDelete, onClose }) => {
    const menuStyle = {
      position: 'fixed',
      top: `${y}px`,
      left: `${x}px`,
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      padding: '8px',
      zIndex: 1000,
    };

    return (
      <div style={menuStyle} className="min-w-[120px]">
        <button
          onClick={onEdit}
          className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left rounded"
        >
          Edit Comment
        </button>
        <button
          onClick={onDelete}
          className="w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100 text-left rounded"
        >
          Delete Highlight
        </button>
      </div>
    );
  };

  // Modify the handleHighlight function in TextSelectionMenu
  const handleHighlight = () => {
    const selection = window.getSelection();
    const text = selection?.toString().trim();
    
    if (text) {
      const highlightId = Date.now().toString();
      const range = selection.getRangeAt(0);
      const highlightedContent = document.createElement('span');
      highlightedContent.dataset.highlightId = highlightId;
      highlightedContent.className = 'highlighted-text';
      highlightedContent.style.backgroundColor = '#ffeb3b50';
      highlightedContent.style.padding = '0 2px';
      highlightedContent.style.borderRadius = '2px';
      highlightedContent.style.cursor = 'pointer';

      // Check if the selection is within the current slide's content
      const slideContent = document.querySelector('.w-[95%].bg-white');
      if (!slideContent.contains(range.commonAncestorContainer)) {
        alert('Please select text within the current slide');
        return;
      }

      try {
        range.surroundContents(highlightedContent);
        
        // Show comment box
        setCommentBox({
          visible: true,
          x: x + 20,
          y: y,
          highlightId,
          text,
          isEditing: false,
          element: highlightedContent
        });

        // Add click handler to the highlighted content
        highlightedContent.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const comment = highlights[currentSlide.id]?.[highlightId]?.comment;
          
          setHighlightContextMenu({
            visible: true,
            x: e.clientX,
            y: e.clientY,
            highlightId,
            text,
            comment
          });
        });

      } catch (error) {
        console.error('Failed to highlight text:', error);
      }
    }
    onClose();
  };

  // Add useEffect to handle existing highlights
  useEffect(() => {
    // Add click handlers to all existing highlights
    const highlightedElements = document.querySelectorAll('.highlighted-text');
    
    highlightedElements.forEach(element => {
      const highlightId = element.dataset.highlightId;
      
      element.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const comment = highlights[currentSlide.id]?.[highlightId]?.comment;
        const text = element.textContent;
        
        setHighlightContextMenu({
          visible: true,
          x: e.clientX,
          y: e.clientY,
          highlightId,
          text,
          comment
        });
      });
    });

    // Cleanup function
    return () => {
      highlightedElements.forEach(element => {
        element.replaceWith(...element.childNodes);
      });
    };
  }, [currentSlide, highlights]); // Add dependencies

  // Add handler for deleting highlights
  const handleDeleteHighlight = (highlightId) => {
    // Remove the highlight from the DOM
    const highlightedElement = document.querySelector(`[data-highlight-id="${highlightId}"]`);
    if (highlightedElement) {
      const parent = highlightedElement.parentNode;
      while (highlightedElement.firstChild) {
        parent.insertBefore(highlightedElement.firstChild, highlightedElement);
      }
      parent.removeChild(highlightedElement);
    }

    // Remove from state
    setHighlights(prev => {
      const newHighlights = { ...prev };
      if (newHighlights[currentSlide.id]) {
        delete newHighlights[currentSlide.id][highlightId];
        if (Object.keys(newHighlights[currentSlide.id]).length === 0) {
          delete newHighlights[currentSlide.id];
        }
      }
      return newHighlights;
    });

    setHighlightContextMenu({ visible: false, x: 0, y: 0, highlightId: null, text: '', comment: '' });
  };

  const [blankSlideData, setBlankSlideData] = useState({});

  // Load on mount
  useEffect(() => {
    const savedBlankSlideData = localStorage.getItem('blankSlideData');
    if (savedBlankSlideData) {
      setBlankSlideData(JSON.parse(savedBlankSlideData));
    }
  }, []);

  // Save on change
  useEffect(() => {
    localStorage.setItem('blankSlideData', JSON.stringify(blankSlideData));
  }, [blankSlideData]);

  useEffect(() => {
    setSlideLayouts(prevLayouts => {
      const newLayouts = { ...prevLayouts };
      currentSlides.forEach(slide => {
        if (!newLayouts[slide.id] || !slide.layouts.some(l => l.layout === newLayouts[slide.id])) {
          newLayouts[slide.id] = slide.layouts[0].layout;
        }
      });
      localStorage.setItem('slideLayouts', JSON.stringify(newLayouts));
      return newLayouts;
    });
  }, [currentSlides]);

  useEffect(() => {
    const savedLayouts = localStorage.getItem('slideLayouts');
    if (savedLayouts) {
      try {
        const parsedLayouts = JSON.parse(savedLayouts);
        // Ensure every slide has a layout
        if (currentSlides.length > 0) {
          currentSlides.forEach(slide => {
            if (!parsedLayouts[slide.id]) {
              parsedLayouts[slide.id] = slide.layouts[0].layout;
            }
          });
        }
        setSlideLayouts(parsedLayouts);
      } catch (error) {
        console.error('Error parsing layouts:', error);
      }
    }
  }, []);

  const defaultCoverSlideData = {
    title: "Portfolio Valuation",
    clientName: "Mr Client 316",
    period: "02-Jan-24 to 14-Jun-24",
    currency: "USD",
    riskProfile: "Moderate",
    accounts: "JB UAE/Swiss - 03150943"
  };

  const [coverSlideData, setCoverSlideData] = useState(defaultCoverSlideData);

  // Load from localStorage on client
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem('coverSlideData');
      if (saved) {
        setCoverSlideData(JSON.parse(saved));
      }
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem('coverSlideData', JSON.stringify(coverSlideData));
    }
  }, [coverSlideData]);

  const [isCoverModalOpen, setIsCoverModalOpen] = useState(false);

  const isCoverSlide = currentSlide?.layouts
    ?.find(layoutObj => layoutObj.layout === slideLayouts[currentSlide.id])
    ?.elements?.some(e => e.widgetType === "coverSlide");

  useEffect(() => {
    ensureHeaderFooterDefaults();
  }, []);

  return (
    <div className="h-screen w-full flex flex-col">
      {/* Toolbar */}
      <div className="h-[10%] w-full flex items-center border-b-2 border-gray-300 justify-between px-4">
        {/* First Div for Logo */}
        <div className="w-[10%]">
          <img
            src="/valuefylogo.png" // Replace with your logo image source
            alt="Logo"
            className="h-10" // Adjust the size of the logo
          />
        </div>

        {/* Second Div for Buttons */}
        <div className="flex items-center justify-center space-x-4 w-[50%]">
          {/* Remove the template button */}
        </div>

        {/* Third Div for Additional Buttons (Optional) */}
        <div className="flex items-center justify-between w-[20%]">
          <button 
            className="p-2 bg-white w-[90px] text-sm rounded-md font-semibold text-center shadow-md hover:bg-gray-300 hover:shadow-lg transition-all duration-300"
            onClick={() => router.push(`/dashboard/${router.query.id}`)}
          >
            Dashboard
          </button>
          <button className="p-2 bg-white text-sm w-[90px] rounded-md font-semibold text-center shadow-md hover:bg-gray-300 hover:shadow-lg transition-all duration-300">
            Email
          </button>
          <button className="p-2 bg-white text-sm w-[90px] rounded-md font-semibold text-center shadow-md hover:bg-gray-300 hover:shadow-lg transition-all duration-300">
            Schedule
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-grow h-[80%] w-[100%]">
        <button
          className="absolute p-2 top-22 left-2 hover:shadow-md transition-all duration-200 rounded z-20"
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "white")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = isSidebarOpen ? "#white" : "transparent")}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          <img
            src={isSidebarOpen ? "/sidebarClose.png" : "/sidebarOpen.png"}
            alt={isSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
            className="w-6 h-6"
          />
        </button>
        <button
          className="absolute p-2 top-22 right-2 hover:shadow-md transition-all duration-200 rounded z-20"
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "white")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = isLayoutbarOpen ? "white" : "transparent")}
          onClick={() => setIsLayoutbarOpen(!isLayoutbarOpen)}
        >
          <img
            src={isLayoutbarOpen ? "/sidebarOpen.png" : "/sidebarClose.png"}
            alt={isLayoutbarOpen ? "Close Sidebar" : "Open Sidebar"}
            className="w-6 h-6"
          />
        </button>
        {/* Sidebar 1: This will show the widgets directly */}
        <div className={`${isSidebarOpen ? "w-[250px] p-4" : "w-0 p-0"
          } transition-all duration-300 overflow-hidden border-r-2 pt-0 border-gray-300 overflow-y-auto`} 
        >
          <h3 className="text-md font-semibold text-right sticky top-0 z-10 h-[5%] p-2" 
          >
            Slide Selector
          </h3>
          <DragDropContext onDragEnd={handleOnDragEnd}>
            <Droppable droppableId="SLIDES_LIST">
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="space-y-2"
                >
                  {currentSlides.map((slide, index) => (
                    <Draggable
                      key={slide.id}
                      draggableId={`draggable-${slide.id}`}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          onClick={() => setCurrentSlide(slide)}
                          className={`
                            mt-4 p-2 bg-white w-[200px] h-[141px]
                            cursor-pointer rounded-lg
                            ${currentSlide && currentSlide.id === slide.id ? 'border-4 border-blue-500' : 'hover:border-2 hover:border-light-blue-500'}
                            shadow-md hover:shadow-lg transition-all duration-300 ease-in-out
                            relative
                            group
                            ${snapshot.isDragging ? 'opacity-50' : ''}
                          `}
                        >
                          {/* Slide content */}
                          <button
                            className="absolute top-2 right-2 bg-transparent text-red-500 rounded-full w-6 h-6 flex items-center justify-center hover:scale-110 transition-all duration-300 z-10
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteSlide(slide.id);
                            }}
                          >
                            <FontAwesomeIcon icon={faTrashAlt} />
                          </button>
                          
                          {/* Slide layouts */}
                          {slide.layouts && slide.layouts.length > 0 ? (
                            slide.layouts
                              .filter((layoutObj) => layoutObj.layout === slideLayouts[slide.id])
                              .map((layoutObj) => (
                                <div key={layoutObj.layout} className="h-full w-full">
                                  <div
                                    className="w-[100%] h-[100%]"
                                    style={{
                                      backgroundImage: `url(${layoutObj.previewImage})`,
                                      backgroundSize: 'contain',
                                      backgroundPosition: 'center',
                                      backgroundRepeat: 'no-repeat'
                                    }}
                                  ></div>
                                </div>
                              ))
                          ) : (
                            <div className="mt-4 w-full">
                              <h5>No layouts available for this slide.</h5>
                            </div>
                          )}
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                  {addSlideButton}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>

        {/* Canvas: Content area for the selected layout */}
        <div 
          className={`w-[60%] border p-1 flex m-auto items-center justify-center h-[90%] rounded-lg relative`} 
          style={{ backgroundColor: "#f5f5f5" }}
          onContextMenu={handleContextMenu}
          onClick={() => {
            setContextMenu({ visible: false, x: 0, y: 0 });
            setTextSelectionMenu({ visible: false, x: 0, y: 0 });
            setHighlightContextMenu({ visible: false, x: 0, y: 0, highlightId: null, text: '', comment: '' });
          }}
        >
          {/* Pencil button */}
          {currentSlide && currentSlide.layouts.some(l => l.elements?.some(e => e.widgetType === "coverSlide")) && (
            <button
              className="absolute top-12 right-12 z-20 text-white"
              title="Edit Cover Slide Details"
              onClick={() => setIsCoverModalOpen(true)}
            >
              <FontAwesomeIcon icon={faPencilAlt} className="w-4 h-4" />
            </button>
          )}

          <div 
            className="w-[95%] bg-white border h-[95%] shadow-md hover:shadow-lg transition-all duration-300 ease-in-out flex flex-col justify-between"
            style={{ fontFamily: globalFont }}
            data-slide-id={currentSlide?.id}
          >
            {/* Header at the top of the slide */}
            {currentSlide && currentSlide.filterKey !== 'coverSlide' && 
              (() => {
                const headerData = localStorage.getItem('slideHeader');
                if (!headerData) return false;
                const { left, right, logo } = JSON.parse(headerData);
                return (left || right || logo) && <Header editable={true} />;
              })()}

            {/* Main slide content/layouts */}
            <div
              className={`flex-1 flex items-center justify-center ${
                isCoverSlide ? "" : "h-[75%]"
              }`}
            >
              {currentSlide && currentSlide.layouts
                ? currentSlide.layouts
                  .filter((layoutObj) => layoutObj.layout === slideLayouts[currentSlide.id])
                  .map((layoutObj) => (
                    <div key={layoutObj.layout} className="w-full h-full rounded-lg" style={{ userSelect: 'text' }}>
                      {layoutObj.elements.map((element) => {
                        if (element.type === "widget") {
                          return (
                            <div key={element.id} className="w-full h-full">
                              {renderWidget(element, slideLayouts[currentSlide.id])} 
                            </div>
                          );
                        } else {
                          return <p key={element.id}>{element.title}</p>; 
                        }
                      })}
                    </div>
                  ))
                : <div className="flex items-center justify-center h-full">
                    <p className="text-gray-500">Please select a slide</p>
                  </div>
              }
            </div>

            {/* Footer at the bottom of the slide */}
            {console.log("currentSlide", currentSlide)}
            {currentSlide && currentSlide.filterKey !== 'coverSlide' && 
              (() => {
                const footerData = localStorage.getItem('slideFooter');
                if (!footerData) return false;
                const { left, right } = JSON.parse(footerData);
                return (left || right) && <Footer
                  editable={true}
                  currentPage={currentSlides.findIndex(slide => slide.id === currentSlide?.id) + 1}
                  totalPages={currentSlides.length}
                  slideName={currentSlide?.title || ""}
                />;
              })()}
          </div>
          {contextMenu.visible && (
            <ContextMenu
              x={contextMenu.x}
              y={contextMenu.y}
              options={dropdownOptions}
              onSelect={handleDropdownSelect}
              onClose={() => setContextMenu({ visible: false, x: 0, y: 0 })}
            />
          )}
          
          {textSelectionMenu.visible && (
            <TextSelectionMenu
              x={textSelectionMenu.x}
              y={textSelectionMenu.y}
              onClose={() => setTextSelectionMenu({ visible: false, x: 0, y: 0 })}
            />
          )}

          {commentBox.visible && (
            <CommentBox
              x={commentBox.x}
              y={commentBox.y}
              onSave={handleCommentSave}
              onClose={() => setCommentBox({ visible: false, x: 0, y: 0, highlightId: null, text: '', isEditing: false })}
              initialComment={commentBox.isEditing ? highlights[currentSlide.id]?.[commentBox.highlightId]?.comment : ''}
              isEditing={commentBox.isEditing}
            />
          )}

          {highlightContextMenu.visible && (
            <HighlightContextMenu
              x={highlightContextMenu.x}
              y={highlightContextMenu.y}
              onEdit={() => {
                setCommentBox({
                  visible: true,
                  x: highlightContextMenu.x,
                  y: highlightContextMenu.y,
                  highlightId: highlightContextMenu.highlightId,
                  text: highlightContextMenu.text,
                  isEditing: true
                });
                setHighlightContextMenu({ visible: false, x: 0, y: 0, highlightId: null, text: '', comment: '' });
              }}
              onDelete={() => handleDeleteHighlight(highlightContextMenu.highlightId)}
              onClose={() => setHighlightContextMenu({ visible: false, x: 0, y: 0, highlightId: null, text: '', comment: '' })}
            />
          )}
        </div>

        {/* Layout Selector: Shows all layouts of the selected slide */}
        <div className={`${isLayoutbarOpen ? "w-[350px] p-4 pt-0" : "w-0 p-0"
          } transition-all duration-300 overflow-y-auto border-l-2 border-gray-300`}
        >
          <h3 className="text-md font-semibold sticky top-0 h-[5%] z-10 p-2"
          >
            Layout Selector
          </h3>
          <div className="space-y-4 w-full">
            {/* Only show layouts if currentSlide is valid */}
            {currentSlide && currentSlide.layouts
              ? currentSlide.layouts.map((layoutObj) => {
                  return (
                    <div
                      key={layoutObj.layout}
                      className={`
                        mt-4 w-[300px] p-2 h-[169px] bg-white cursor-pointer rounded-lg
                        ${slideLayouts[currentSlide.id] === layoutObj.layout ? 'border-4 border-blue-500' : 'hover:border-2 hover:border-light-blue-500'}
                        shadow-md hover:shadow-lg transition-all duration-300 ease-in-out rounded-lg
                      `}
                      onClick={() => handleLayoutChange(currentSlide.id, layoutObj.layout)}
                    >
                      <div
                        className="w-[100%] h-[100%]"
                        style={{
                          backgroundImage: `url(${layoutObj.previewImage})`,
                          backgroundSize: 'contain',
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat'
                        }}
                      ></div>
                    </div>
                  );
                })
              : <div className="flex items-center justify-center h-20">
                  <p className="text-gray-500">No layouts available</p>
                </div>
            }
          </div>
        </div>
      </div>

      {/* Add the modal component before the main content */}
      <AddSlideModal
        isOpen={isAddSlideModalOpen}
        onClose={() => setIsAddSlideModalOpen(false)}
        availableSlides={availableSlides}
        selections={newSlideSelections}
        onSelectionChange={handleSelectionChange}
        onAddSlides={handleAddSlides}
      />

      {isCoverModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">Edit Cover Slide Details</h2>
            <div className="flex flex-col gap-4">
              <input
                className="border p-2 rounded"
                placeholder="Title"
                value={coverSlideData.title}
                onChange={e => setCoverSlideData({ ...coverSlideData, title: e.target.value })}
              />
              <input
                className="border p-2 rounded"
                placeholder="Client Name"
                value={coverSlideData.clientName}
                onChange={e => setCoverSlideData({ ...coverSlideData, clientName: e.target.value })}
              />
              <input
                className="border p-2 rounded"
                placeholder="Period"
                value={coverSlideData.period}
                onChange={e => setCoverSlideData({ ...coverSlideData, period: e.target.value })}
              />
              <input
                className="border p-2 rounded"
                placeholder="Currency"
                value={coverSlideData.currency}
                onChange={e => setCoverSlideData({ ...coverSlideData, currency: e.target.value })}
              />
              <input
                className="border p-2 rounded"
                placeholder="Risk Profile"
                value={coverSlideData.riskProfile}
                onChange={e => setCoverSlideData({ ...coverSlideData, riskProfile: e.target.value })}
              />
              <input
                className="border p-2 rounded"
                placeholder="Accounts"
                value={coverSlideData.accounts}
                onChange={e => setCoverSlideData({ ...coverSlideData, accounts: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => setIsCoverModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                onClick={() => setIsCoverModalOpen(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorPage;
