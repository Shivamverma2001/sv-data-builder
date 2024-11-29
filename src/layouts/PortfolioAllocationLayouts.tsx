import React from "react";
import { ResponsiveContainer, PieChart, Pie, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid, Legend } from "recharts";

// First layout: Horizontal arrangement
export const LayoutHorizontal = ({ pieData1, pieData2, pieData3, areaData, chartSize, customFontSize }) => (
  <div className="flex flex-col w-full h-full space-y-4">
    {/* Row for Pie Charts */}
    <div className="flex justify-between w-full">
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

    {/* Area Chart */}
    <div className="w-full">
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

// Second layout: Vertical arrangement
export const LayoutVertical = ({ pieData1, pieData2, pieData3, areaData, chartSize, customFontSize }) => {
    // Set smaller sizes for the Pie chart when the container width is smaller than 400
    console.log(chartSize)
    const isSmallWidth = chartSize.width < 210;
  
    // Calculate dynamic radius values based on the container size
    const pieRadius = isSmallWidth ? 15 : 60; // Smaller radius for small widths
    const outerRadius = isSmallWidth ? 25 : 80; // Outer radius for small widths
    const widthOfPie = isSmallWidth ? 100 : 210;
    console.log("84",chartSize, pieRadius, outerRadius,widthOfPie );
    
  
    return (
      <div className="flex w-full h-full space-y-4">
        {/* Column for Pie Charts */}
        <div className="flex flex-col w-[30%] space-y-4">
          {/* Pie Chart 1 */}
          <ResponsiveContainer width={widthOfPie * 0.8} height={chartSize.height * 0.5}>
            <PieChart>
              <Pie
                data={pieData1}
                cx="50%"
                cy="50%"
                innerRadius={pieRadius}
                outerRadius={outerRadius}
                fill="#8884d8"
                dataKey="value"
              />
              <Tooltip contentStyle={{ fontSize: customFontSize }} />
            </PieChart>
          </ResponsiveContainer>
  
          {/* Pie Chart 2 */}
          <ResponsiveContainer width={widthOfPie * 0.8} height={chartSize.height *0.5}>
            <PieChart>
              <Pie
                data={pieData2}
                cx="50%"
                cy="50%"
                innerRadius={pieRadius}
                outerRadius={outerRadius}
                fill="#82ca9d"
                dataKey="value"
              />
              <Tooltip contentStyle={{ fontSize: customFontSize }} />
            </PieChart>
          </ResponsiveContainer>
  
          {/* Pie Chart 3 */}
          <ResponsiveContainer width={widthOfPie * 0.8} height={chartSize.height*0.5}>
            <PieChart>
              <Pie
                data={pieData3}
                cx="50%"
                cy="50%"
                innerRadius={pieRadius}
                outerRadius={outerRadius}
                fill="#ffc658"
                dataKey="value"
              />
              <Tooltip contentStyle={{ fontSize: customFontSize }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
  
        {/* Area Chart */}
        <div className="w-full">
          <ResponsiveContainer width="100%" height={chartSize.height * 1.5}>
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

  export const LayoutReverseHorizontal = ({ pieData1, pieData2, pieData3, areaData, chartSize, customFontSize }) => (
    <div className="flex flex-col w-full h-full space-y-4">
      {/* Area Chart */}
      <div className="w-full">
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
      {/* Row for Pie Charts */}
      <div className="flex justify-between w-full">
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
    </div>
  );
  