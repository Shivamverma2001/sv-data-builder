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

  // Ref for the parent container to detect its size
  const containerRef = useRef(null);

  // State to store the selected width and height
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  // Determine the chart size based on the parent container
  const getChartSize = () => {
    if (containerSize.height === 150) {
      return { width: 240, height: 150 }; // Smaller size
    } else if (containerSize.height === 600) {
      return { width: 250, height: 600 }; // Larger size
    }
    return { width: 240, height: 170 }; // Default fallback
  };

  useEffect(() => {
    // Check the container size on mount and on resize
    const updateSize = () => {
      if (containerRef.current) {
        const parentWidth = containerRef.current.offsetWidth;
        const parentHeight = containerRef.current.offsetHeight;
        setContainerSize({ width: parentWidth, height: parentHeight });
      }
    };

    // Update size initially and on resize
    window.addEventListener("resize", updateSize);
    updateSize();

    return () => {
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  // Get the appropriate size based on the container height
  const chartSize = getChartSize();

  return (
<div ref={containerRef} className="w-full h-full bg-lightgray p-5">
        {/* Pie charts in a flex container */}
<div className="flex justify-between w-full h-[50%] items-center">
        {/* Pie Chart 1 */}
        <ResponsiveContainer width={chartSize.width} height={chartSize.height}>
          <PieChart>
            <Pie data={pieData1} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" dataKey="value" />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        {/* Pie Chart 2 */}
        <ResponsiveContainer width={chartSize.width} height={chartSize.height}>
          <PieChart>
            <Pie data={pieData2} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#82ca9d" dataKey="value" />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        {/* Pie Chart 3 */}
        <ResponsiveContainer width={chartSize.width} height={chartSize.height}>
          <PieChart>
            <Pie data={pieData3} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#ffc658" dataKey="value" />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Area chart below the pie charts */}
      <div className="flex justify-center items-center w-full h-[50%]">
              <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={areaData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
            <Legend />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PortfolioAllocation;
