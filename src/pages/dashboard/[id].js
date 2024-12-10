import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import PortfolioAllocation from "../../widgets/PortfolioAllocation";
import CoverSlide from '../../widgets/CoverSlide';
import PerformancePreview from "../../widgets/PerformancePreview";
import DraggableTextBox from '@/components/DraggableTextBox';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload } from '@fortawesome/free-solid-svg-icons';

const DashboardView = () => {
  const router = useRouter();
  const [globalFont, setGlobalFont] = useState("Raleway");
  const [currentSlide, setCurrentSlide] = useState(null);
  const [currentSlides, setCurrentSlides] = useState([]);
  const [textBoxes, setTextBoxes] = useState({});
  const [slideLayouts, setSlideLayouts] = useState({});
  const [highlights, setHighlights] = useState({});

  // Load saved data from localStorage
  useEffect(() => {
    const savedFont = localStorage.getItem('globalFont');
    const savedSlides = localStorage.getItem('currentSlides');
    const savedTextBoxes = localStorage.getItem('slideTextBoxes');
    const savedLayouts = localStorage.getItem('slideLayouts');
    const savedHighlights = localStorage.getItem('slideHighlights');

    if (savedFont) setGlobalFont(savedFont);
    if (savedSlides) {
      const parsedSlides = JSON.parse(savedSlides);
      setCurrentSlides(parsedSlides);
      setCurrentSlide(parsedSlides[0] || null);
    }
    if (savedTextBoxes) setTextBoxes(JSON.parse(savedTextBoxes));
    if (savedLayouts) {
      try {
        const parsedLayouts = JSON.parse(savedLayouts);
        setSlideLayouts(parsedLayouts);
      } catch (error) {
        console.error('Error parsing layouts:', error);
        // If no saved layouts, use first layout of each slide as default
        if (currentSlides.length > 0) {
          const defaultLayouts = currentSlides.reduce((acc, slide) => {
            acc[slide.id] = slide.layouts[0].layout;
            return acc;
          }, {});
          setSlideLayouts(defaultLayouts);
        }
      }
    }
    if (savedHighlights) {
      setHighlights(JSON.parse(savedHighlights));
    }
  }, []);

  // Add useEffect to apply highlights when slide changes
  useEffect(() => {
    if (!currentSlide) return;

    // Get highlights for current slide
    const slideHighlights = highlights[currentSlide.id] || {};
    
    // Apply each highlight
    Object.entries(slideHighlights).forEach(([highlightId, highlight]) => {
      const textNodes = document.evaluate(
        `//text()[contains(., '${highlight.text}')]`,
        document.body,
        null,
        XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
        null
      );

      for (let i = 0; i < textNodes.snapshotLength; i++) {
        const textNode = textNodes.snapshotItem(i);
        const span = document.createElement('span');
        span.dataset.highlightId = highlightId;
        span.className = 'highlighted-text';
        span.style.backgroundColor = highlight.color;
        span.style.padding = '0 2px';
        span.style.borderRadius = '2px';

        // Add hover functionality for tooltip (read-only)
        span.addEventListener('mouseenter', () => {
          const tooltip = document.createElement('div');
          const tooltipId = `tooltip-${Date.now()}`;
          tooltip.id = tooltipId;
          tooltip.className = 'highlight-tooltip';
          tooltip.innerHTML = `<p>${highlight.comment}</p>`;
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

        const range = document.createRange();
        range.selectNode(textNode);
        range.surroundContents(span);
      }
    });
  }, [currentSlide, highlights]);

  // Function to render widgets
  const renderWidget = (widget, renderLayout) => {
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
          backgroundImage={currentLayoutObj?.backgroundImage}
          backgroundColor={currentLayoutObj?.backgroundColor}
          layout={renderLayout} 
        />;
      case "performancePreview":
        return <PerformancePreview 
          layout={renderLayout}
          backgroundColor={currentLayoutObj?.backgroundColor}
          backgroundImage={currentLayoutObj?.backgroundImage}
        />;
      case "blank":
        return (
          <div 
            className="w-full h-full relative" // Add relative positioning
            style={{
              backgroundColor: currentLayoutObj?.backgroundColor,
              backgroundImage: currentLayoutObj?.backgroundImage ? `url(${currentLayoutObj.backgroundImage})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Text boxes will be positioned relative to this div */}
            {textBoxes[currentSlide.id]?.map((textBox) => (
              <ReadOnlyTextBox
                key={textBox.id}
                text={textBox.text}
                position={textBox.position}
              />
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  // Create a ReadOnlyTextBox component inside DashboardView
  const ReadOnlyTextBox = ({ text, position }) => {
    return (
      <div 
        className="absolute p-2 bg-white border border-gray-200 rounded shadow-sm"
        style={{ 
          minWidth: '100px',
          minHeight: '50px',
          maxWidth: '300px',  // Set a reasonable max width
          maxHeight: '200px', // Set a reasonable max height
          position: 'absolute',
          left: `${position?.x || 100}px`,
          top: `${position?.y || 100}px`,
          zIndex: 10,
          overflowY: 'auto',  // Enable vertical scrolling
          overflowX: 'hidden', // Hide horizontal scrollbar
          wordWrap: 'break-word', // Wrap long words
          whiteSpace: 'pre-wrap', // Preserve line breaks and spaces
        }}
      >
        {text}
      </div>
    );
  };

  const handleDownloadPDF = async () => {
    try {
      // Initialize PDF in landscape mode with A4 size
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [297, 210],  // A4 dimensions in mm
      });

      const mainCanvas = document.querySelector('.slide-canvas');
      if (!mainCanvas) return;

      // Save current slide
      const currentSlideBackup = currentSlide;

      // Loop through all slides
      for (let i = 0; i < currentSlides.length; i++) {
        // Set current slide to capture
        setCurrentSlide(currentSlides[i]);
        
        // Wait for the slide to render
        await new Promise(resolve => setTimeout(resolve, 1000));

        // If not the first page, add a new page
        if (i > 0) {
          pdf.addPage([297, 210], 'landscape');
        }

        const canvas = await html2canvas(mainCanvas, {
          scale: 2,
          useCORS: true,
          logging: false,
          allowTaint: true,
          backgroundColor: '#ffffff',
          width: mainCanvas.offsetWidth,
          height: mainCanvas.offsetHeight,
        });

        // Add image to PDF with full page dimensions
        pdf.addImage(
          canvas.toDataURL('image/png', 1.0),
          'PNG',
          0,
          0,
          297,  // Full width of A4 landscape
          210,  // Full height of A4 landscape
          undefined,
          'FAST'
        );
      }

      // Restore original slide
      setCurrentSlide(currentSlideBackup);

      pdf.save('presentation.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col">
      {/* Header */}
      <div className="h-[10%] w-full flex items-center border-b-2 border-gray-300 justify-between px-4" 
        style={{ backgroundColor: "#f5f5f5" }}
      >
        <div className="w-[10%]">
          <img src="/valuefylogo.png" alt="Logo" className="h-10" />
        </div>
        <button 
          onClick={handleDownloadPDF}
          className="p-2 bg-white text-sm w-[120px] rounded-md font-semibold text-center shadow-md hover:bg-gray-300 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
        >
          <FontAwesomeIcon 
            icon={faDownload} 
            className="w-4 h-4"
          />
          Download PDF
        </button>
      </div>

      {/* Main Content */}
      <div className="flex flex-grow h-[90%] w-[100%]" style={{ backgroundColor: "#f5f5f5" }}>
        {/* Slide Layout Sidebar */}
        <div className="w-[250px] p-4 border-r-2 border-gray-300 overflow-y-auto" 
          style={{ backgroundColor: "#f5f5f5" }}
        >
          <h3 className="text-md font-semibold text-right sticky top-0 z-10 h-[5%] p-2" 
            style={{ backgroundColor: "#f5f5f5" }}
          >
            Slides
          </h3>
          <div className="space-y-4">
            {currentSlides.map((slide) => (
              <div
                key={slide.id}
                onClick={() => setCurrentSlide(slide)}
                className={`
                  mt-4 p-2 bg-white w-[200px] h-[141px]
                  cursor-pointer rounded-lg
                  ${currentSlide && currentSlide.id === slide.id ? 'border-4 border-blue-500' : 'hover:border-2 hover:border-light-blue-500'}
                  shadow-md hover:shadow-lg transition-all duration-300 ease-in-out
                  relative
                `}
              >
                {slide.layouts && slide.layouts.length > 0 && (
                  slide.layouts
                    .filter(layoutObj => layoutObj.layout === (slideLayouts[slide.id] || slide.layouts[0].layout))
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
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Canvas */}
        <div className="w-[calc(100%-250px)] h-full p-4 flex items-center justify-center">
          <div 
            className="slide-canvas w-full h-full bg-white border shadow-md hover:shadow-lg transition-all duration-300 ease-in-out"
            style={{ 
              fontFamily: globalFont,
              aspectRatio: '16/9',  // Maintain 16:9 aspect ratio
            }}
          >
            {currentSlide && currentSlide.layouts ? (
              currentSlide.layouts
                .filter(layoutObj => layoutObj.layout === (slideLayouts[currentSlide.id] || currentSlide.layouts[0].layout))
                .map((layoutObj) => (
                  <div key={layoutObj.layout} className="w-full h-full rounded-lg">
                    {layoutObj.elements.map((element) => (
                      element.type === "widget" ? (
                        <div key={element.id} className="w-full h-full">
                          {renderWidget(element, slideLayouts[currentSlide.id] || currentSlide.layouts[0].layout)}
                        </div>
                      ) : (
                        <p key={element.id}>{element.title}</p>
                      )
                    ))}
                  </div>
                ))
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500">Please select a slide</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView; 