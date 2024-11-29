import React, { useState, useEffect, useRef } from "react";
import { LayoutHorizontal, LayoutVertical } from "../layouts/PortfolioAllocationLayouts";

const PortfolioAllocation = ({layout}) => {
  // Pie chart data (same as before)
  const pieData1 = [
    { name: 'Group A', value: 400 },
    { name: 'Group B', value: 300 },
    { name: 'Group C', value: 300 },
    { name: 'Group D', value: 200 },
  ];

  const pieData2 = [
    { name: 'Group E', value: 250 },
    { name: 'Group F', value: 350 },
    { name: 'Group G', value: 300 },
    { name: 'Group H', value: 500 },
  ];

  const pieData3 = [
    { name: 'Group I', value: 450 },
    { name: 'Group J', value: 200 },
    { name: 'Group K', value: 300 },
    { name: 'Group L', value: 400 },
  ];

  // Area chart data (same as before)
  const areaData = [
    { name: 'Jan', uv: 4000, pv: 2400, amt: 2400 },
    { name: 'Feb', uv: 3000, pv: 1398, amt: 2210 },
    { name: 'Mar', uv: 2000, pv: 9800, amt: 2290 },
    { name: 'Apr', uv: 2780, pv: 3908, amt: 2000 },
    { name: 'May', uv: 1890, pv: 4800, amt: 2181 },
    { name: 'Jun', uv: 4000, pv: 2400, amt: 2400 },
    { name: 'Jul', uv: 3000, pv: 1398, amt: 2210 },
    { name: 'Aug', uv: 2000, pv: 9800, amt: 2290 },
    { name: 'Sep', uv: 2780, pv: 3908, amt: 2000 },
    { name: 'Oct', uv: 1890, pv: 4800, amt: 2181 },
    { name: 'Nov', uv: 2780, pv: 3908, amt: 2000 },
    { name: 'Dec', uv: 1890, pv: 4800, amt: 2181 },
  ];

  const containerRef = useRef(null);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [alignment,setAlignment] = useState("horizontal")

  const getChartSize = () => {
    
    if (containerSize.width < 400 && layout == "vertical") {
      // Smaller size for vertical layout when the container width is less than 400
      return { width: 200, height: 100 };  // Adjust these values as needed
    } else if (containerSize.width < 400) {
      // Default smaller size for horizontal layout when the container width is less than 400
      return { width: 240, height: 120 }; 
    } else if (containerSize.width > 300) {
      // Larger size for widths above 300
      return { width: 240, height: 400 }; 
    }
    // Default fallback for other cases
    return { width: 240, height: 170 };
  };


  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const parentWidth = containerRef.current.offsetWidth;
        const parentHeight = containerRef.current.offsetHeight;
        setContainerSize({ width: parentWidth, height: parentHeight });
      }
    };

    window.addEventListener("resize", updateSize);
    updateSize(); // Trigger size calculation on mount

    return () => {
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  const chartSize = getChartSize();
  const customFontSize = containerSize.width < 300 ? 10 : 16;

  // // Layout selection logic
  // const layout = "horizontal";  // Change this to 'vertical' to switch layout

  return (
    <div ref={containerRef} className="w-full h-full bg-lightgray p-1">
      {/* Render selected layout */}
      {layout === alignment ? (
        <LayoutHorizontal
          pieData1={pieData1}
          pieData2={pieData2}
          pieData3={pieData3}
          areaData={areaData}
          chartSize={chartSize}
          customFontSize={customFontSize}
        />
      ) : (
        <LayoutVertical
          pieData1={pieData1}
          pieData2={pieData2}
          pieData3={pieData3}
          areaData={areaData}
          chartSize={chartSize}
          customFontSize={customFontSize}
        />
      )}
    </div>
  );
};

export default PortfolioAllocation;
