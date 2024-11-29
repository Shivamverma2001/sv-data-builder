import React, { useState } from "react";
import PortfolioAllocation from "../../widgets/PortfolioAllocation"; // Import PortfolioAllocation widget

const EditorPage = () => {
  // List of slides with different elements including widgets
  const slides = [
    {
      id: 1,
      title: "Portfolio Allocation Widget",
      content: "This is the content of the slide.",
      layouts: [
        { layout: "horizontal", elements: [{ id: "portfolio-allocation", type: "widget", widgetType: "portfolioAllocation" }] },
        { layout: "vertical", elements: [{ id: "portfolio-allocation-2", type: "widget", widgetType: "portfolioAllocation" }] },
        { layout: "reverseHorizontal", elements: [{ id: "portfolio-allocation-3", type: "widget", widgetType: "portfolioAllocation" }] },
      ],
    },
    {
      id: 2,
      title: "Portfolio Allocation Widget",
      content: "This is the content of the slide.",
      layouts: [
        { layout: "horizontal", elements: [{ id: "portfolio-allocation", type: "widget", widgetType: "portfolioAllocation" }] },
        { layout: "vertical", elements: [{ id: "portfolio-allocation-2", type: "widget", widgetType: "portfolioAllocation" }] },
      ],
    },
  ];

  // State to manage the currently selected slide
  const [currentSlide, setCurrentSlide] = useState(slides[0]); // Default to the first slide

  // State to manage the layouts for each slide (keyed by slide ID)
  const [slideLayouts, setSlideLayouts] = useState(
    slides.reduce((acc, slide) => {
      acc[slide.id] = slide.layouts[0].layout; // Default to the first layout for each slide
      return acc;
    }, {})
  );

  // Function to render widgets dynamically based on layout
  const renderWidget = (widget, renderLayout) => {
    switch (widget.widgetType) {
      case "portfolioAllocation":
        return <PortfolioAllocation layout={renderLayout} />;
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
    <div className="h-screen flex flex-col">
      {/* Toolbar */}
      <div className="h-[10%] w-full bg-gray-200 flex items-center justify-between px-4">
        <h2 className="text-lg font-semibold">Toolbar</h2>
        <div className="flex space-x-4">
          <button className="p-2 bg-blue-500 text-white rounded">Tool 1</button>
          <button className="p-2 bg-blue-500 text-white rounded">Tool 2</button>
          <button className="p-2 bg-blue-500 text-white rounded">Tool 3</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-grow h-[80%] bg-gray-100">
        {/* Sidebar 1: This will show the widgets directly */}
        <div className="w-[20%] bg-gray-100 p-4 overflow-y-auto flex flex-col items-center justify-start">
          <h3 className="text-lg font-semibold">Slide Selector</h3>
          <div className="space-y-4 w-full">
            <ul className="space-y-2">
              {slides.map((slide) => (
                <div
                  key={slide.id}
                  onClick={() => {
                    setCurrentSlide(slide);
                  }}
                  className={`
                    mt-4 w-full p-2 bg-white
                    cursor-pointer
                    ${currentSlide.id === slide.id ? 'border-4 border-blue-500' : 'hover:border-2 hover:border-light-blue-500'}
                    transition-all duration-300 ease-in-out
                  `}
                >
                  <h5 className="font-bold">{slide.title}</h5>
                  {/* Render the layouts for the selected slide */}
                  {slide.layouts && slide.layouts.length > 0 ? (
                    slide.layouts
                      .filter((layoutObj) => layoutObj.layout === slideLayouts[slide.id]) // Filter layouts by the selected layout of this slide
                      .map((layoutObj) => (
                        <div key={layoutObj.layout} className="mt-4 w-full">
                          {layoutObj.elements.map((element) => {
                            if (element.type === "widget") {
                              return (
                                <div key={element.id} className="mt-4 w-full">
                                  {renderWidget(element, layoutObj.layout)} {/* Dynamically render widget */}
                                </div>
                              );
                            } else if (element.type === "text") {
                              return <p key={element.id}>{element.content}</p>; // For non-widget elements (e.g., text)
                            } else {
                              return null; // Add handling for other types of elements if needed
                            }
                          })}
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
        <div className="flex-grow bg-white border p-4 flex flex-col items-center justify-center h-[90%]">
          {/* Render the elements dynamically for the selected layout */}
          {currentSlide.layouts
            ? currentSlide.layouts
              .filter((layoutObj) => layoutObj.layout === slideLayouts[currentSlide.id]) // Only show the selected layout for the current slide
              .map((layoutObj) => (
                <div key={layoutObj.layout} className="w-[97%] h-[90%]">
                  <h1 className="font-bold text-3xl">{currentSlide.title}</h1>
                  {layoutObj.elements.map((element) => {
                    if (element.type === "widget") {
                      return (
                        <div key={element.id} className="mt-4 w-full">
                          {renderWidget(element, slideLayouts[currentSlide.id])} {/* Dynamically render widget */}
                        </div>
                      );
                    } else {
                      return <p key={element.id}>{element.title}</p>; // For non-widget elements (e.g., text)
                    }
                  })}
                  <h6>{currentSlide.id}</h6>
                </div>
              ))
            : null}
        </div>

        {/* Layout Selector: Shows all layouts of the selected slide */}
        <div className="w-[20%] bg-gray-100 p-4 overflow-y-auto">
          <h3 className="text-lg text-center font-semibold">Layout Selector</h3>
          <div className="space-y-4 w-full">
            {/* Loop through all layouts for the selected slide */}
            {currentSlide.layouts
              ? currentSlide.layouts.map((layoutObj) => {
                return (
                  <div
                    key={layoutObj.layout}
                    className={`
                      mt-4 w-full p-2 bg-white cursor-pointer
                      ${slideLayouts[currentSlide.id] === layoutObj.layout ? 'border-4 border-blue-500' : 'hover:border-2 hover:border-light-blue-500'}
                      transition-all duration-300 ease-in-out
                    `}
                    onClick={() => handleLayoutChange(currentSlide.id, layoutObj.layout)}
                  >
                    <h5 className="font-bold mb-2">{layoutObj.layout.charAt(0).toUpperCase() + layoutObj.layout.slice(1)} Layout</h5>
                    {layoutObj.elements.map((element) => {
                      if (element.type === "widget") {
                        return (
                          <div key={element.id} className="mt-4 w-full p-2">
                            {renderWidget(element, layoutObj.layout)} {/* Dynamically render widget */}
                          </div>
                        );
                      } else {
                        return <p key={element.id}>{element.content}</p>; // For non-widget elements (e.g., text)
                      }
                    })}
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
