// src/data/slides.js

export const slides = [
    {
      id: 1,
      title: "Cover Slide",
      content: "Cover Slide",
      filterKey: "coverSlide",
      layouts: [
        { 
          layout: "horizontal", 
          backgroundImage: "/coverImage1.png", 
          previewImage: "/previewLayouts/CoverSlideLayoutPreview/CoverSlideLayout2.png", 
          elements: [{ id: "cover-slide-1", type: "widget", widgetType: "coverSlide" }] 
        },
        { 
          layout: "vertical", 
          backgroundImage: "/coverImage1.png", 
          previewImage: "/previewLayouts/CoverSlideLayoutPreview/CoverSlideLayout1.png", 
          elements: [{ id: "cover-slide-2", type: "widget", widgetType: "coverSlide" }] 
        },
        { 
          layout: "horizontalReverse", 
          backgroundImage: "/coverImage1.png", 
          previewImage: "/previewLayouts/CoverSlideLayoutPreview/CoverSlideLayout3.png", 
          elements: [{ id: "cover-slide-3", type: "widget", widgetType: "coverSlide" }] 
        },
      ],
    },
    {
      id: 2,
      title: "Allocation Widget",
      content: "This is the content of the slide.",
      filterKey: "portfolioAllocation",
      layouts: [
        { 
          layout: "horizontal", 
          previewImage: "/previewLayouts/PortfolioAllocationLayouts/PortfolioAllocationPreviewLayout1.png", 
          elements: [{ id: "portfolio-allocation", type: "widget", widgetType: "portfolioAllocation" }] 
        },
        { 
          layout: "vertical", 
          previewImage: "/previewLayouts/PortfolioAllocationLayouts/PortfolioAllocationPreviewLayout2.png", 
          elements: [{ id: "portfolio-allocation-2", type: "widget", widgetType: "portfolioAllocation" }] 
        },
        { 
          layout: "verticalWithTextArea", 
          previewImage: "/previewLayouts/PortfolioAllocationLayouts/PortfolioAllocationPreviewLayout3.png", 
          elements: [{ id: "portfolio-allocation-3", type: "widget", widgetType: "portfolioAllocation" }] 
        },
      ],
    },
    {
      id: 3,
      title: "Performance Overview",
      content: "This is the content of the slide.",
      filterKey: "performanceReview",
      layouts: [
        { 
          layout: "horizontal", 
          previewImage: "/previewLayouts/PerformancePreviewLayouts/PerformancePreviewLayout1.png", 
          elements: [{ id: "performance-review-1", type: "widget", widgetType: "performancePreview" }] 
        },
        { 
          layout: "vertical", 
          previewImage: "/previewLayouts/PerformancePreviewLayouts/PerformancePreviewLayout2.png", 
          elements: [{ id: "performance-review-2", type: "widget", widgetType: "performancePreview" }] 
        },
        { 
          layout: "horizontalReverse", 
          previewImage: "/previewLayouts/PerformancePreviewLayouts/PerformancePreviewLayout3.png", 
          elements: [{ id: "performance-review-3", type: "widget", widgetType: "performancePreview" }] 
        },
        { 
          layout: "verticalReverse", 
          previewImage: "/previewLayouts/PerformancePreviewLayouts/PerformancePreviewLayout4.png", 
          elements: [{ id: "performance-review-4", type: "widget", widgetType: "performancePreview" }] 
        },
      ],
    },
    {
      id: 4,
      title: "Disclaimers",
      content: "Disclaimer slide with important information.",
      filterKey: "disclaimers",
      layouts: [
        {
          layout: "horizontal",
          previewImage: "/previewLayouts/DisclaimerLayoutPreview/DisclaimerLayout1.png",
          elements: [{ id: "disclaimers-horizontal", type: "widget", widgetType: "disclaimers" }]
        }
      ],
    },
    {
      id: 5,
      title: "Blank Slide",
      content: "Blank Slide",
      filterKey: "blankSlide",
      layouts: [
        { 
          layout: "blank", 
          previewImage: "/previewLayouts/BlankLayoutPreviews/BlankLayout.png",
          elements: [{ id: "blank-slide", type: "widget", widgetType: "blank" }] 
        }
      ],
    }
  ];
  
  export default slides;