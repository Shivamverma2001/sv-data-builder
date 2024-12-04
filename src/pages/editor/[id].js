import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import PortfolioAllocation from "../../widgets/PortfolioAllocation"; // Import PortfolioAllocation widget
import CoverSlide from '../../widgets/CoverSlide';
import PerformancePreview from "../../widgets/PerformancePreview";

const EditorPage = () => {
  const router = useRouter();
  const { selectedItems } = router.query;
  const selectedItemsArray = Array.isArray(selectedItems) ? selectedItems : selectedItems?.split(",") || [];
  const [globalFont, setGlobalFont] = useState("Raleway");
  // List of slides with different elements including widgets
  const slides = [
    {
      id: 1,
      title: "Cover Slide",
      content: "Cover Slide",
      filterKey: "coverSlide",
      layouts: [
        { layout: "horizontal", backgroundImage: "/coverImage1.png", previewImage: "/previewLayouts/CoverSlideLayoutPreview/CoverSlideLayout1.png", elements: [{ id: "cover-slide-1", type: "widget", widgetType: "coverSlide" }], },
        { layout: "vertical", backgroundImage: "/coverImage1.png", previewImage: "/previewLayouts/CoverSlideLayoutPreview/CoverSlideLayout2.png", elements: [{ id: "cover-slide-2", type: "widget", widgetType: "coverSlide" }], },
        { layout: "reverseHorizontal", backgroundImage: "/coverImage1.png", previewImage: "/previewLayouts/CoverSlideLayoutPreview/CoverSlideLayout3.png", elements: [{ id: "cover-slide-3", type: "widget", widgetType: "coverSlide" }], },
      ],
    },
    {
      id: 2,
      title: "Portfolio Allocation Widget",
      content: "This is the content of the slide.",
      filterKey: "portfolioAllocation",
      layouts: [
        { layout: "horizontal", previewImage: "/previewLayouts/PortfolioAllocationLayouts/PortfolioAllocationPreviewLayout1.png", elements: [{ id: "portfolio-allocation", type: "widget", widgetType: "portfolioAllocation" }] },
        { layout: "vertical", previewImage: "/previewLayouts/PortfolioAllocationLayouts/PortfolioAllocationPreviewLayout2.png", elements: [{ id: "portfolio-allocation-2", type: "widget", widgetType: "portfolioAllocation" }] },
      ],
    },
    {
      id: 3,
      title: "Performance Review",
      content: "This is the content of the slide.",
      filterKey: "performanceReview",
      layouts: [
        { layout: "horizontal", previewImage: "/previewLayouts/PortfolioAllocationLayouts/PortfolioAllocationPreviewLayout1.png", elements: [{ id: "performance-review-1", type: "widget", widgetType: "performancePreview" }] },
        { layout: "vertical", previewImage: "/previewLayouts/PortfolioAllocationLayouts/PortfolioAllocationPreviewLayout1.png", elements: [{ id: "performance-review-2", type: "widget", widgetType: "performancePreview" }] },
        { layout: "horizontalReverse", previewImage: "/previewLayouts/PortfolioAllocationLayouts/PortfolioAllocationPreviewLayout1.png", elements: [{ id: "performance-review-3", type: "widget", widgetType: "performancePreview" }] },
        { layout: "verticalReverse",previewImage: "/previewLayouts/PortfolioAllocationLayouts/PortfolioAllocationPreviewLayout1.png", elements: [{ id: "performance-review-4", type: "widget", widgetType: "performancePreview" }] },
      ],
    },
  ];

  // State to manage the currently selected slide
  const [currentSlide, setCurrentSlide] = useState(slides[0]); // Default to the first slide
  const [currentSlides, setCurrentSlides] = useState([]);

  // State to manage the layouts for each slide (keyed by slide ID)
  const [slideLayouts, setSlideLayouts] = useState(
    slides.reduce((acc, slide) => {
      acc[slide.id] = slide.layouts[0].layout; // Default to the first layout for each slide
      return acc;
    }, {})
  );

  const handleFontChange = (font) => {
    setGlobalFont((prevFont) => (prevFont === "Raleway" ? "Arial" : "Raleway"));
  };

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLayoutbarOpen, setIsLayoutbarOpen] = useState(true);

  useEffect(() => {
    if (selectedItemsArray.length > 0) {
      // Filter slides where the filterKey matches one of the selectedItems
      const filteredSlides = slides.filter(
        (slide) => selectedItemsArray.includes(slide.filterKey) || slide.id === 1
      );
      setCurrentSlides(filteredSlides);
    }
  }, [selectedItemsArray, slides]);

  // Function to render widgets dynamically based on layout
  const renderWidget = (widget, renderLayout) => {
    switch (widget.widgetType) {
      case "portfolioAllocation":
        return <PortfolioAllocation layout={renderLayout} />;
      case "coverSlide":
        return <CoverSlide backgroundImage={renderLayout.backgroundImage} layout={renderLayout} />;
      case "performancePreview":
        return <PerformancePreview layout={renderLayout} />;
      // Add more widget types as needed
      default:
        return null;
    }
  };

  // Function to handle layout change for a specific slide
  const handleLayoutChange = (slideId, newLayout) => {
    setSlideLayouts((prevLayouts) => ({
      ...prevLayouts,
      [slideId]: newLayout, // Update the layout for the specific slide
    }));
  };

  return (
    <div className="h-screen w-full flex flex-col" style={{ fontFamily: globalFont }}>
      {/* Toolbar */}
      <div className="h-[10%] w-full flex items-center border-b-2 border-gray-300 justify-between px-4" style={{ backgroundColor: "#f5f5f5" }}>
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
          <button className="flex flex-col items-center p-2 justify-center hover:bg-gray-200 hover:scale-105 transition-all duration-300 ease-in-out" onClick={() => handleFontChange("Times New Roman")}>
            <img
              src="/template.png"
              alt="Tool Icon"
              className="w-8 h-8 mb-2 transition-all duration-300 ease-in-out hover:scale-110"
            />
            <span className="font-semibold text-xs">Template</span>
          </button>
          <button className="flex flex-col items-center p-2 justify-center hover:bg-gray-200 hover:scale-105 transition-all duration-300 ease-in-out">
            <img
              src="/colorpalet.png"
              alt="Background Color"
              className="w-8 h-8 mb-2 transition-all duration-300 ease-in-out hover:scale-110"
            />
            <span className="font-semibold text-xs">Background</span>
          </button>
          <button className="flex flex-col items-center p-2 justify-center hover:bg-gray-200 hover:scale-105 transition-all duration-300 ease-in-out">
            <img
              src="/background.png"
              alt="Background Image"
              className="w-8 h-8 mb-2 transition-all duration-300 ease-in-out hover:scale-110"
            />
            <span className="font-semibold text-xs">Image</span>
          </button>
          <button className="flex flex-col items-center p-2 justify-center hover:bg-gray-200 hover:scale-105 transition-all duration-300 ease-in-out">
            <img
              src="/shapes.png"
              alt="Shapes"
              className="w-8 h-8 mb-2 transition-all duration-300 ease-in-out hover:scale-110"
            />
            <span className="font-semibold text-xs">Shape</span>
          </button>
          <button className="flex flex-col items-center p-2 justify-center hover:bg-gray-200 hover:scale-105 transition-all duration-300 ease-in-out">
            <img
              src="/fontColor.png"
              alt="Font Color"
              className="w-8 h-8 mb-2 transition-all duration-300 ease-in-out hover:scale-110"
            />
            <span className="font-semibold text-xs">Color</span>
          </button>
          <button className="flex flex-col items-center p-2 justify-center hover:bg-gray-200 hover:scale-105 transition-all duration-300 ease-in-out">
            <img
              src="/font.png"
              alt="Font"
              className="w-8 h-8 mb-2 transition-all duration-300 ease-in-out hover:scale-110"
            />
            <span className="font-semibold text-xs">Font</span>
          </button>
        </div>

        {/* Third Div for Additional Buttons (Optional) */}
        <div className="flex items-center justify-between w-[20%]">
          <button className="p-2 bg-white w-[90px] text-sm rounded-md font-semibold text-center shadow-md hover:bg-gray-300 hover:shadow-lg transition-all duration-300">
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
      <div className="flex flex-grow h-[80%] w-[100%]" style={{ backgroundColor: "#f5f5f5" }}>
        <button
          className="absolute p-2 top-22 left-2 hover:shadow-md transition-all duration-200 rounded z-20"
          style={{ backgroundColor: isSidebarOpen ? "#f5f5f5" : "#f5f5f5" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f5f5f5")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = isSidebarOpen ? "#f5f5f5" : "transparent")}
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
          style={{ backgroundColor: isLayoutbarOpen ? "#f5f5f5" : "#f5f5f5" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f5f5f5")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = isLayoutbarOpen ? "#f5f5f5" : "transparent")}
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
          } transition-all duration-300 overflow-hidden border-r-2 pt-0 border-gray-300 overflow-y-auto`} style={{ backgroundColor: "#f5f5f5" }}>
          <h3 className="text-md font-semibold text-right sticky top-0 z-10 h-[5%] p-2" style={{ backgroundColor: "#f5f5f5" }}>Slide Selector</h3>
          <div className="space-y-4 w-full">
            <ul className="space-y-2">
              {currentSlides.map((slide) => (
                <div
                  key={slide.id}
                  onClick={() => {
                    setCurrentSlide(slide);
                  }}
                  className={`
                    mt-4 p-2 bg-white w-[200px] h-[150px]
                    cursor-pointer rounded-lg
                    ${currentSlide.id === slide.id ? 'border-4 border-blue-500' : 'hover:border-2 hover:border-light-blue-500'}
                    shadow-md hover:shadow-lg transition-all duration-300 ease-in-out
                  `}
                >
                  {slide.layouts && slide.layouts.length > 0 ? (
                    slide.layouts
                      .filter((layoutObj) => layoutObj.layout === slideLayouts[slide.id])
                      .map((layoutObj) => (
                        <div key={layoutObj.layout} className="h-full w-full">
                          <div
                            className="w-[100%] h-[100%]"
                            style={{
                              backgroundImage: `url(${layoutObj.previewImage})`,
                              backgroundSize: 'contain',  // Ensure the entire image is visible
                              backgroundPosition: 'center',  // Center the image inside the div
                              backgroundRepeat: 'no-repeat'  // Prevent image from repeating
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
              ))}
            </ul>
          </div>
        </div>

        {/* Canvas: Content area for the selected layout */}
        <div className={`
          w-[60%] border p-4 flex m-auto items-center justify-center h-[80%] rounded-lg`} style={{ backgroundColor: "#f5f5f5" }}>
          <div className="w-[95%] bg-white border  h-[90%] shadow-md hover:shadow-lg transition-all duration-300 ease-in-out">
            {/* Render the elements dynamically for the selected layout */}
            {currentSlide.layouts
              ? currentSlide.layouts
                .filter((layoutObj) => layoutObj.layout === slideLayouts[currentSlide.id])
                .map((layoutObj) => (
                  <div key={layoutObj.layout} className="w-full h-full rounded-lg">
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
                    <h6>{currentSlide.id}</h6>
                  </div>
                ))
              : null}
          </div>
        </div>

        {/* Layout Selector: Shows all layouts of the selected slide */}
        <div className={`${isLayoutbarOpen ? "w-[350px] p-4 pt-0" : "w-0 p-0"
          } transition-all duration-300 overflow-y-auto border-l-2 border-gray-300`} style={{ backgroundColor: "#f5f5f5" }}>
          <h3 className="text-md font-semibold sticky top-0 h-[5%] z-10 p-2" style={{ backgroundColor: "#f5f5f5" }}>Layout Selector</h3>
          <div className="space-y-4 w-full">
            {/* Loop through all layouts for the selected slide */}
            {currentSlide.layouts
              ? currentSlide.layouts.map((layoutObj) => {
                return (
                  <div
                    key={layoutObj.layout}
                    className={`
                      mt-4 w-[300px] p-2 h-[250px] bg-white cursor-pointer rounded-lg
                      ${slideLayouts[currentSlide.id] === layoutObj.layout ? 'border-4 border-blue-500' : 'hover:border-2 hover:border-light-blue-500'}
                      shadow-md hover:shadow-lg transition-all duration-300 ease-in-out rounded-lg¯
                    `}
                    onClick={() => handleLayoutChange(currentSlide.id, layoutObj.layout)}
                  >
                    <div
                      className="w-[100%] h-[100%]"
                      style={{
                        backgroundImage: `url(${layoutObj.previewImage})`,
                        backgroundSize: 'contain',  // Ensure the entire image is visible
                        backgroundPosition: 'center',  // Center the image inside the div
                        backgroundRepeat: 'no-repeat'  // Prevent image from repeating
                      }}
                    ></div>
                  </div>
                );
              })
              : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorPage;
