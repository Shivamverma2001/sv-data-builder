import React, { useState } from "react";
import PortfolioAllocation from "../../widgets/PortfolioAllocation";

const EditorPage = () => {
  // List of slides with different elements including widgets
  const slides = [
    {
      id: 1,
      title: "Portfolio Allocation Widget",
      elements: [
        {
          id: "portfolio-allocation",
          type: "widget",
          widgetType: "portfolioAllocation", // Reference the widget type for conditional rendering
        },
      ],
    },
    {
      id: 2,
      title: "Portfolio Overview",
      content: "Content of Slide 2",
    },
    { id: 3, title: "Slide 3", content: "Content of Slide 3" },
    { id: 4, title: "Slide 4", content: "Content of Slide 4" },
  ];

  // State to manage the currently selected slide
  const [currentSlide, setCurrentSlide] = useState(slides[0]);

  // Function to render widgets dynamically
  const renderWidget = (widget) => {
    switch (widget.widgetType) {
      case "portfolioAllocation":
        return <PortfolioAllocation />;
      // Add more widget types as needed
      default:
        return null;
    }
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
      <div className="flex flex-grow">
        {/* Sidebar 1: This will show the widgets directly */}
        <div className="w-[20%] bg-gray-100 p-4 overflow-y-auto flex flex-col items-center justify-start">
          <div className="space-y-4 w-full">
            {currentSlide.elements
              ? currentSlide.elements.map((element) => {
                console.log(element);
                
                  if (element.type === "widget") {
                    return (
                      <div key={element.id} className="mt-4 w-full bg-white">
                        {renderWidget(element)} {/* Dynamically render widget */}
                        <h6 className="font-bold mb-4">{element.title}</h6>
                      </div>
                    );
                  }
                  return null;
                  
                })
                

              : null}
              
          </div>
        </div>

        {/* Canvas: Content area for the selected slide */}
        <div className="flex-grow bg-white border p-4 flex flex-col items-center justify-center h-[90%]">
          {/* Render the elements dynamically for the selected slide */}
          {currentSlide.elements ? (
            <div className="flex flex-wrap justify-center gap-4 sm:w-[400px] md:w-full h-[100%]">
              {/* Render widget if it exists */}
              {currentSlide.elements.map((element) => {
                if (element.type === "widget") {
                  return (
                    <div key={element.id} className="mt-4 w-full">
                      {renderWidget(element)} {/* Dynamically render widget */}
                    </div>
                  );
                } else {
                  return <p key={element.id}>{element.content}</p>; // For non-widget elements (e.g., text)
                }
              })}
            </div>
          ) : (
            <p className="text-gray-600">{currentSlide.content}</p> // Default content for slides without elements
          )}
        </div>

        {/* Sidebar 2: Optionally add other content */}
        <div className="w-[20%] bg-gray-100 p-4 overflow-y-auto">
          <h3 className="font-bold mb-4">Sidebar 2</h3>
          <ul className="space-y-2">
            {slides.map((slide) => (
              <li
                key={slide.id}
                className={`p-2 border rounded cursor-pointer ${
                  currentSlide.id === slide.id ? "bg-blue-100" : ""
                }`}
                onClick={() => setCurrentSlide(slide)} // Set the selected slide
              >
                {slide.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EditorPage;
