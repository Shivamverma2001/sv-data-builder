import React, { useState, useEffect, useRef } from "react";
import { ResponsiveContainer, PieChart, Pie, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend } from "recharts";

const PortfolioAllocation = () => {
  // Example data for the Pie charts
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

  // Example data for the Area chart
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

  // Logging the size for debugging
  const getChartSize = () => {
    if (containerSize.width < 300) {
      return { width: 240, height: 120 }; // Smaller size
    } else if (containerSize.width > 300) {
      return { width: 240, height: 350 }; // Larger size
    }
    return { width: 240, height: 170 }; // Default fallback
  };

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const parentWidth = containerRef.current.offsetWidth;
        const parentHeight = containerRef.current.offsetHeight;
        console.log("Container Size:", parentWidth, parentHeight); // Debug log
        setContainerSize({ width: parentWidth, height: parentHeight });
      }
    };

    window.addEventListener("resize", updateSize);
    updateSize(); // Trigger size calculation on mount

    return () => {
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  // We will use fixed width and height for testing
  const chartSize = getChartSize();

  // Set custom font size for tooltips and axis labels
  const customFontSize = containerSize.width < 300 ? 10 : 16; // Dynamic font size based on container width

  return (
    <div ref={containerRef} className="w-full h-full bg-lightgray p-1">
      {/* Pie charts */}
      <div className="flex justify-between w-full h-[50%] items-center">
        {/* Pie Chart 1 */}
        <ResponsiveContainer width={chartSize.width} height={(chartSize.height * 3) / 4}>
          <PieChart>
            <Pie
              data={pieData1}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            />
            <Tooltip contentStyle={{ fontSize: customFontSize }} />
          </PieChart>
        </ResponsiveContainer>

        {/* Pie Chart 2 */}
        <ResponsiveContainer width={chartSize.width} height={(chartSize.height * 3) / 4}>
          <PieChart>
            <Pie
              data={pieData2}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              fill="#82ca9d"
              dataKey="value"
            />
            <Tooltip contentStyle={{ fontSize: customFontSize }} />
          </PieChart>
        </ResponsiveContainer>

        {/* Pie Chart 3 */}
        <ResponsiveContainer width={chartSize.width} height={(chartSize.height * 3) / 4}>
          <PieChart>
            <Pie
              data={pieData3}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              fill="#ffc658"
              dataKey="value"
            />
            <Tooltip contentStyle={{ fontSize: customFontSize }} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Area chart */}
      <div className="flex justify-center items-center w-full h-[50%]">
        <ResponsiveContainer width="100%" height={chartSize.height}>
          <AreaChart data={areaData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: customFontSize }} />
            <YAxis tick={{ fontSize: customFontSize }} />
            <Tooltip contentStyle={{ fontSize: customFontSize }} />
            <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
            <Legend wrapperStyle={{ fontSize: customFontSize }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PortfolioAllocation;
