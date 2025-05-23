import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExpand, faCompress, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import PortfolioAllocation from "../../widgets/PortfolioAllocation";
import CoverSlide from '../../widgets/CoverSlide';
import PerformancePreview from "../../widgets/PerformancePreview";
import Disclaimers from "@/widgets/Disclaimers";
import BlankSlide from "@/widgets/BlankSlide";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface Slide {
  id: string;
  layouts: {
    layout: string;
    backgroundColor?: string;
    backgroundImage?: string;
    previewImage?: string;
    elements?: {
      id: string;
      type: string;
      widgetType?: string;
      title?: string;
    }[];
  }[];
}

interface Highlight {
  text: string;
  color: string;
  comment: string;
}

interface HighlightMap {
  [key: string]: { [key: string]: Highlight };
}

interface TextBox {
  id: string;
  text: string;
  position: { x: number; y: number };
}

interface TextBoxMap {
  [key: string]: TextBox[];
}

interface LayoutMap {
  [key: string]: string;
}

interface BlankSlideFields {
  text?: string;
  title?: string;
  uploadedFile?: File | null;
  previewUrl?: string | null;
  isEditingTitle?: boolean;
  isDragOver?: boolean;
}

const NavigationButtons: React.FC = () => {
  return (
    <div className="fixed z-50 bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-4">
      <button className="p-3 rounded-full bg-white shadow-lg">
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>
      <button className="p-3 rounded-full bg-white shadow-lg">
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
    </div>
  );
};

const DashboardView: React.FC = () => {
  const router = useRouter();
  const [globalFont, setGlobalFont] = useState<string>("Raleway");
  const [currentSlide, setCurrentSlide] = useState<Slide | null>(null);
  const [currentSlides, setCurrentSlides] = useState<Slide[]>([]);
  const [textBoxes, setTextBoxes] = useState<TextBoxMap>({});
  const [slideLayouts, setSlideLayouts] = useState<LayoutMap>({});
  const [highlights, setHighlights] = useState<HighlightMap>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [blankSlideData, setBlankSlideData] = useState<Record<string, BlankSlideFields>>({});
  const fileInputRef = useRef(null);
  const [coverSlideData, setCoverSlideData] = useState(() => {
    const saved = localStorage.getItem('coverSlideData');
    return saved
      ? JSON.parse(saved)
      : {
          title: "Portfolio Valuation",
          clientName: "Mr Client 316",
          period: "02-Jan-24 to 14-Jun-24",
          currency: "USD",
          riskProfile: "Moderate",
          accounts: "JB UAE/Swiss - 03150943"
        };
  });

  useEffect(() => {
    const savedFont = localStorage.getItem('globalFont');
    const savedSlides = localStorage.getItem('currentSlides');
    const savedTextBoxes = localStorage.getItem('slideTextBoxes');
    const savedLayouts = localStorage.getItem('slideLayouts');
    const savedHighlights = localStorage.getItem('slideHighlights');

    if (savedFont) setGlobalFont(savedFont);
    if (savedSlides) {
      const parsedSlides: Slide[] = JSON.parse(savedSlides);
      setCurrentSlides(parsedSlides);
      setCurrentSlide(parsedSlides[0] || null);
    }
    if (savedTextBoxes) setTextBoxes(JSON.parse(savedTextBoxes));
    if (savedLayouts) {
      try {
        const parsedLayouts: LayoutMap = JSON.parse(savedLayouts);
        setSlideLayouts(parsedLayouts);
      } catch (error) {
        console.error('Error parsing layouts:', error);
        if (currentSlides.length > 0) {
          const defaultLayouts = currentSlides.reduce((acc, slide) => {
            acc[slide.id] = slide.layouts[0].layout;
            return acc;
          }, {} as LayoutMap);
          setSlideLayouts(defaultLayouts);
        }
      }
    }
    if (savedHighlights) {
      setHighlights(JSON.parse(savedHighlights));
    }
  }, []);

  useEffect(() => {
    if (!currentSlide) return;

    const slideHighlights = highlights[currentSlide.id] || {};
    Object.entries(slideHighlights).forEach(([highlightId, highlight]) => {
      const textNodes = document.evaluate(
        `//text()[contains(., '${highlight.text}')]`,
        document.body,
        null,
        XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
        null
      );

      for (let i = 0; i < textNodes.snapshotLength; i++) {
        const textNode = textNodes.snapshotItem(i) as Text;
        const span = document.createElement('span');
        span.dataset.highlightId = highlightId;
        span.className = 'highlighted-text';
        span.style.backgroundColor = highlight.color;
        span.style.padding = '0 2px';
        span.style.borderRadius = '2px';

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

  const renderWidget = (widget: any, renderLayout: string) => {
    const currentLayoutObj = currentSlide?.layouts.find(l => l.layout === renderLayout);

    switch (widget.widgetType) {
      case "portfolioAllocation":
        return <PortfolioAllocation 
          layout={renderLayout as "horizontal" | "vertical" | "verticalWithTextArea"}
          backgroundColor={currentLayoutObj?.backgroundColor}
          backgroundImage={currentLayoutObj?.backgroundImage}
        />;
      case "coverSlide":
        return <CoverSlide 
          layout="horizontal"
          coverData={coverSlideData}
        />;
      case "performancePreview":
        return <PerformancePreview 
          layout={renderLayout as "horizontal" | "vertical" | "horizontalReverse" | "verticalReverse"}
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
            uploadedFile={blankSlideData[currentSlide.id]?.uploadedFile || null}
            setUploadedFile={f => setBlankSlideData(d => ({ ...d, [currentSlide.id]: { ...d[currentSlide.id], uploadedFile: f } }))}
            previewUrl={blankSlideData[currentSlide.id]?.previewUrl || null}
            setPreviewUrl={u => setBlankSlideData(d => ({ ...d, [currentSlide.id]: { ...d[currentSlide.id], previewUrl: u } }))}
            isEditingTitle={blankSlideData[currentSlide.id]?.isEditingTitle || false}
            setIsEditingTitle={b => setBlankSlideData(d => ({ ...d, [currentSlide.id]: { ...d[currentSlide.id], isEditingTitle: b } }))}
            isDragOver={blankSlideData[currentSlide.id]?.isDragOver || false}
            setIsDragOver={b => setBlankSlideData(d => ({ ...d, [currentSlide.id]: { ...d[currentSlide.id], isDragOver: b } }))}
            fileInputRef={fileInputRef}
            backgroundColor={currentLayoutObj?.backgroundColor}
            backgroundImage={currentLayoutObj?.backgroundImage}
            readOnly={true}
          />;
      default:
        return null;
    }
  };

  const ReadOnlyTextBox: React.FC<{ text: string; position: { x: number; y: number } }> = ({ text, position }) => {
    return (
      <div 
        className="absolute p-3 bg-white border border-gray-200 rounded-lg shadow-sm"
        style={{ 
          minWidth: '100px',
          minHeight: '50px',
          maxWidth: '300px',
          maxHeight: '200px',
          position: 'absolute',
          left: `${position?.x || 100}px`,
          top: `${position?.y || 100}px`,
          zIndex: 10,
          overflowY: 'auto',
          overflowX: 'hidden',
          wordWrap: 'break-word',
          whiteSpace: 'pre-wrap',
        }}
      >
        {text}
      </div>
    );
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      canvasRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  // Handle keyboard navigation in fullscreen
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (!isFullscreen) return;

      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        
        const currentIndex = currentSlides.findIndex(slide => slide.id === currentSlide?.id);
        if (currentIndex === -1) return;

        let nextIndex;
        if (event.key === 'ArrowRight') {
          // Go to next slide, or stay at last slide
          nextIndex = Math.min(currentIndex + 1, currentSlides.length - 1);
        } else {
          // Go to previous slide, or stay at first slide
          nextIndex = Math.max(currentIndex - 1, 0);
        }

        setCurrentSlide(currentSlides[nextIndex]);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [isFullscreen, currentSlides, currentSlide]);

  // Optional: Add navigation buttons in fullscreen mode
  const NavigationButtons = () => {
    if (!isFullscreen) return null;

    const currentIndex = currentSlides.findIndex(slide => slide.id === currentSlide?.id);
    
    return (
      <>
        <button
          onClick={() => setCurrentSlide(currentSlides[Math.max(currentIndex - 1, 0)])}
          disabled={currentIndex === 0}
          className={`
            fixed left-6 top-1/2 -translate-y-1/2 p-3
            rounded-full bg-white shadow-lg hover:shadow-xl
            transition-all duration-200 z-50
            ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}
          `}
        >
          <FontAwesomeIcon 
            icon={faChevronLeft}
            className="w-5 h-5 text-gray-600"
          />
        </button>

        <button
          onClick={() => setCurrentSlide(currentSlides[Math.min(currentIndex + 1, currentSlides.length - 1)])}
          disabled={currentIndex === currentSlides.length - 1}
          className={`
            fixed right-6 top-1/2 -translate-y-1/2 p-3
            rounded-full bg-white shadow-lg hover:shadow-xl
            transition-all duration-200 z-50
            ${currentIndex === currentSlides.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}
          `}
        >
          <FontAwesomeIcon 
            icon={faChevronRight}
            className="w-5 h-5 text-gray-600"
          />
        </button>
      </>
    );
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const currentIndex = currentSlides.findIndex(slide => slide.id === currentSlide?.id);
      
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (currentIndex > 0) {
          setCurrentSlide(currentSlides[currentIndex - 1]);
        }
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (currentIndex < currentSlides.length - 1) {
          setCurrentSlide(currentSlides[currentIndex + 1]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlides, currentSlide, setCurrentSlide]);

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
    const savedBlankSlideData = localStorage.getItem('blankSlideData');
    if (savedBlankSlideData) {
      setBlankSlideData(JSON.parse(savedBlankSlideData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('blankSlideData', JSON.stringify(blankSlideData));
  }, [blankSlideData]);

  useEffect(() => {
    localStorage.setItem('coverSlideData', JSON.stringify(coverSlideData));
  }, [coverSlideData]);

  return (
    <div className="h-screen w-full bg-gray-50 flex">
      {/* Slide Layout Toggle Button */}
      <button
        className="absolute p-2 top-3 left-4 hover:shadow-md transition-all duration-200 rounded z-20"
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

      {/* Collapsible Slide Navigation Sidebar */}
      <div 
        className={`${
          isSidebarOpen ? "w-[300px]" : "w-0"
        } bg-white shadow-lg border-r border-gray-200 transition-all duration-300 overflow-hidden`}
      >
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg text-right font-semibold text-gray-800">
            Presentation Slides
          </h3>
        </div>
        <div className="p-4 space-y-6 overflow-y-auto" style={{ height: 'calc(100vh - 73px)' }}>
          {currentSlides.map((slide) => (
            <div
              key={slide.id}
              onClick={() => setCurrentSlide(slide)}
              className={`
                group relative bg-white rounded-xl cursor-pointer
                ${currentSlide && currentSlide.id === slide.id 
                  ? 'ring-2 ring-blue-500 shadow-lg' 
                  : 'hover:shadow-md border border-gray-200'
                }
                transition-all duration-200 ease-in-out
                w-full
                hover:transform hover:scale-[1.02]
                mb-4 last:mb-8
                pb-2
              `}
            >
              <div className="aspect-video w-full overflow-hidden rounded-xl">
                {slide.layouts && slide.layouts.length > 0 && (
                  slide.layouts
                    .filter(layoutObj => layoutObj.layout === (slideLayouts[slide.id] || slide.layouts[0].layout))
                    .map((layoutObj) => (
                      <div key={layoutObj.layout} className="w-full h-full p-2">
                        <div
                          className="w-full h-full transform transition-transform duration-200"
                          style={{
                            backgroundImage: `url(${layoutObj.previewImage})`,
                            backgroundSize: 'contain',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                            minHeight: '160px'
                          }}
                        />
                      </div>
                    ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 p-4 overflow-hidden bg-white">
        <div className="w-full h-full flex items-center justify-center relative">
          {/* Fullscreen button with FontAwesome */}
          <button
            onClick={toggleFullscreen}
            className={`
              p-3 rounded-full bg-white shadow-lg hover:shadow-xl
              transition-all duration-200
              ${isFullscreen 
                ? 'fixed top-6 right-6 z-50' 
                : 'absolute top-4 right-4 z-30'
              }
            `}
            title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            <FontAwesomeIcon 
              icon={isFullscreen ? faCompress : faExpand}
              className="w-5 h-5 text-gray-600 hover:text-gray-800 transition-colors"
            />
          </button>

          {/* Navigation Buttons */}
          {isFullscreen && <NavigationButtons />}

          {/* Canvas with ref */}
          <div 
            ref={canvasRef}
            className={`
              transition-all duration-300 ease-in-out
              ${isFullscreen 
                ? 'fixed inset-0' 
                : 'w-full max-w-[1400px] max-h-[800px] aspect-video rounded-2xl shadow-xl border border-gray-200'
              }
              overflow-hidden
            `}
            style={{ fontFamily: globalFont }}
          >
            <div
              className="w-full h-full"
              style={{ 
                aspectRatio: isFullscreen ? undefined : '16/9',
              }}
            >
              {currentSlide && currentSlide.layouts ? (
                <div className="w-full h-full flex flex-col">
                  {/* Header */}
                  {!currentSlide?.layouts
                    ?.find(layoutObj => layoutObj.layout === (slideLayouts[currentSlide.id] || currentSlide.layouts[0].layout))
                    ?.elements?.some(e => e.widgetType === "coverSlide") && (
                      (() => {
                        const headerData = localStorage.getItem('slideHeader');
                        if (!headerData) return false;
                        const { left, right, logo } = JSON.parse(headerData);
                        return (left || right || logo) && <Header editable={false} />;
                      })()
                    )}

                  {/* Main content */}
                  <div className="flex-1 h-[75%]">
                    {currentSlide.layouts
                      .filter(layoutObj => layoutObj.layout === (slideLayouts[currentSlide.id] || currentSlide.layouts[0].layout))
                      .map((layoutObj) => (
                        <div key={layoutObj.layout} className="w-full h-full">
                          {layoutObj.elements?.map((element) => (
                            element.type === "widget" ? (
                              <div key={element.id} className="w-full h-full">
                                {renderWidget(element, slideLayouts[currentSlide.id])}
                              </div>
                            ) : (
                              <p key={element.id} className="p-4 text-gray-700">{element.title}</p>
                            )
                          ))}
                        </div>
                      ))}
                  </div>

                  {/* Footer */}
                  {!currentSlide?.layouts
                    ?.find(layoutObj => layoutObj.layout === (slideLayouts[currentSlide.id] || currentSlide.layouts[0].layout))
                    ?.elements?.some(e => e.widgetType === "coverSlide") && (
                      (() => {
                        const footerData = localStorage.getItem('slideFooter');
                        if (!footerData) return false;
                        const { left, right } = JSON.parse(footerData);
                        return (left || right) && <Footer
                          editable={false}
                          currentPage={currentSlides.findIndex(slide => slide.id === currentSlide?.id) + 1}
                          totalPages={currentSlides.length}
                          slideName={currentSlide?.title || ""}
                        />;
                      })()
                    )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <p className="text-gray-500 text-lg">Select a slide to preview</p>
                    <p className="text-gray-400 text-sm mt-2">Choose from the sidebar on the left</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

};

export default DashboardView;
