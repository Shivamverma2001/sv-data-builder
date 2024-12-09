import React from "react";
import PieChartDemo from "../components/ui/PieChartDemo";
import TableDemo from "../components/ui/TableDemo";
import HouseViewCard from "@/components/ui/HouseViewCard";
import Analytics from "@/components/ui/Analytics";

export const PerformancePreviewHorizontalLayout = ({
    containerSize,
}: {
    containerSize: { width: number; height: number };
}) => {
    const width = containerSize.width;
    const exampleData1 = [
        { browser: "debt", visitors: 75, fill: "#F0FFFF" },
        { browser: "equity", visitors: 400, fill: "#3d68cc" },
    ];
    const exampleData2 = [
        { browser: "debt", visitors: 90, fill: "#F0FFFF" },
        { browser: "equity", visitors: 400, fill: "#3d68cc" },
    ];
    const exampleData3 = [
        { browser: "debt", visitors: 50, fill: "#F0FFFF" },
        { browser: "equity", visitors: 420, fill: "#3d68cc" },
    ];
    const exampleData4 = [
        { browser: "debt", visitors: 30, fill: "#F0FFFF" },
        { browser: "equity", visitors: 430, fill: "#3d68cc" },
    ];
    const mainTitle1 = "4.4";
    const subTitle1 = "Overall";
    const mainTitle2 = "4.5";
    const subTitle2 = "Performance";
    const mainTitle3 = "4.3";
    const subTitle3 = "Risk";
    const mainTitle4 = "4.4";
    const subTitle4 = "Quality";


    const sampleChartData1 = [
        { browser: "Debt", visitors: 275, fill: "#89CFF0" },
        { browser: "Equity", visitors: 200, fill: "#3d68cc" },
      ];
      
      const sampleChartConfig1 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };
      const sampleChartData2 = [
        { browser: "Large Cap.", visitors: 250, fill: "#458cbf" },
        { browser: "Liquid", visitors: 250, fill: "#F0FFFF" },
        { browser: "Arbitrag", visitors: 200, fill: "#89CFF0" },
        { browser: "Large & Mid Cap.", visitors: 350, fill: "#3d68cc" },
      ];
      
      const sampleChartConfig2 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };
      const sampleChartData3 = [
        { browser: "Large", visitors: 600, fill: "#3d68cc" },
        { browser: "Mid", visitors: 300, fill: "#458cbf" },
        { browser: "Small", visitors: 50, fill: "#89CFF0" },
        { browser: "Other", visitors: 100, fill: "#F0FFFF" },
      ];
      
      const sampleChartConfig3 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };

    // Style adjustments based on container width
    let padding = "p-4";
    let fontSize = "text-base";
    let gap = "gap-4";
    let margin = "m-4";
    let headingSize = "16px"; // Set as string value
    let lineHeight = "leading-relaxed";
    let tableWidth = "w-[50%]";
    let marginBottom = "mb-6";
    let textpadding = "p-4";
    // Apply styles based on container width
    if (width < 250) {
        padding = "p-0";
        fontSize = "2px";
        gap = "gap-2";
        margin = "m-2";
        headingSize = "5px";  // Update to pixel value
        lineHeight = "leading-tight";
        marginBottom = "mb-0";
        tableWidth = "w-[50%]"; // Table should occupy full width on smaller screens
        textpadding = "p-0";
    } else if (width >= 250 && width < 300) {
        padding = "p-3";
        fontSize = "3px";
        gap = "gap-3";
        margin = "m-2";
        marginBottom = "mb-2";
        headingSize = "8px";  // Update to pixel value
        lineHeight = "leading-normal";
        tableWidth = "w-[50%]"; // Table still takes half the width
        textpadding = "p-1";
    } else if (width >= 300) {
        padding = "p-4";
        fontSize = "14px";
        gap = "gap-4";
        margin = "m-2";
        marginBottom = "mb-6";
        headingSize = "24px";  // Set heading size for larger screens
        lineHeight = "leading-relaxed";
        textpadding = "p-2 mt-2";
        tableWidth = "w-[60%]"; // Table width remains the same for larger sizes
    }

    return (
        <div className={`flex flex-col ${lineHeight} ${padding} w-full h-full`}>
            <div className={`hii ${gap} w-[100%] h-[50%] flex mb-6`}>
                {/* Table Section */}
                <div className={`${tableWidth} mb-4`}>
                    <h1
                        className={`font-bold pl-2 mr-4 mb-2 text-center`}
                        style={{ fontSize: headingSize }}  // Apply headingSize to fontSize
                    >
                        Investments
                    </h1>
                    <div className={`w-full h-full`} style={{ fontSize }}>
                        <TableDemo containerSize={containerSize} />
                    </div>
                </div>
                <div className={`w-[40%] ml-4`}>
                    <h1 className={`font-bold mb-2 text-center`} style={{ fontSize: headingSize }}>Performance Metrics</h1>
                    <div className="flex">
                        {/* Main Pie Chart */}
                        <div className={`border rounded-lg hover:shadow-lg border-gray-600 ${margin}`}>
                            <HouseViewCard containerSize={containerSize} chartData={exampleData1} mainTitle={mainTitle1} subTitle={subTitle1} />
                        </div>
                        <div className={`flex border hover:shadow-lg rounded-lg ${margin} border-gray-600`}>
                            <div>
                                <HouseViewCard containerSize={containerSize} chartData={exampleData2} mainTitle={mainTitle2} subTitle={subTitle2} />
                            </div>
                            <div >
                                <HouseViewCard containerSize={containerSize} chartData={exampleData3} mainTitle={mainTitle3} subTitle={subTitle3} />
                            </div>
                            <div >
                                <HouseViewCard containerSize={containerSize} chartData={exampleData4} mainTitle={mainTitle4} subTitle={subTitle4} />
                            </div>
                        </div>
                        {/* Additional Pie Charts */}
                    </div>
                    <p className={`text-gray-500 m-2 ml-4 ${textpadding} rounded-lg w-[40%] text-balance`} style={{ fontSize: fontSize, backgroundColor: "#fffdd0" }}>
                        House view captures the aggregate analysis at portfolio level derived from the individual components of the portfolio.
                    </p>
                </div>
            </div>
            <div className={`${gap} w-[100%] h-[50%] flex p-2 pt-0 mt-2 ml-4`}>
                <div className="flex mb-4 w-[70%] h-full">
                    {/* Additional Pie Charts */}
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData1}
                            chartConfig={sampleChartConfig1}
                            containerSize={containerSize}
                            title="Assets"
                        />
                    </div>
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData2}
                            chartConfig={sampleChartConfig2}
                            containerSize={containerSize}
                            title="Categories"
                        />
                    </div>
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData3}
                            chartConfig={sampleChartConfig3}
                            containerSize={containerSize}
                            title="Equity"
                        />
                    </div>
                </div>
                <div className="w-[30%]">
                    <h1
                        className={`font-bold mt-2 text-center`}
                        style={{ fontSize: headingSize }}  // Apply headingSize to fontSize
                    >
                        Analytics
                    </h1>
                    <Analytics containerSize={containerSize} />
                </div>
            </div>
        </div>
    );
};

export const PerformancePreviewVerticalLayout = ({
    containerSize,
}: {
    containerSize: { width: number; height: number };
}) => {
    const width = containerSize.width;
    const exampleData1 = [
        { browser: "debt", visitors: 75, fill: "#F0FFFF" },
        { browser: "equity", visitors: 400, fill: "#3d68cc" },
    ];
    const exampleData2 = [
        { browser: "debt", visitors: 90, fill: "#F0FFFF" },
        { browser: "equity", visitors: 400, fill: "#3d68cc" },
    ];
    const exampleData3 = [
        { browser: "debt", visitors: 50, fill: "#F0FFFF" },
        { browser: "equity", visitors: 420, fill: "#3d68cc" },
    ];
    const exampleData4 = [
        { browser: "debt", visitors: 30, fill: "#F0FFFF" },
        { browser: "equity", visitors: 430, fill: "#3d68cc" },
    ];
    const mainTitle1 = "4.4";
    const subTitle1 = "Overall";
    const mainTitle2 = "4.5";
    const subTitle2 = "Performance";
    const mainTitle3 = "4.3";
    const subTitle3 = "Risk";
    const mainTitle4 = "4.4";
    const subTitle4 = "Quality";


    const sampleChartData1 = [
        { browser: "Debt", visitors: 275, fill: "#89CFF0" },
        { browser: "Equity", visitors: 200, fill: "#3d68cc" },
      ];
      
      const sampleChartConfig1 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };
      const sampleChartData2 = [
        { browser: "Large Cap.", visitors: 250, fill: "#458cbf" },
        { browser: "Liquid", visitors: 250, fill: "#F0FFFF" },
        { browser: "Arbitrag", visitors: 200, fill: "#89CFF0" },
        { browser: "Large & Mid Cap.", visitors: 350, fill: "#3d68cc" },
      ];
      
      const sampleChartConfig2 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };
      const sampleChartData3 = [
        { browser: "Large", visitors: 600, fill: "#3d68cc" },
        { browser: "Mid", visitors: 300, fill: "#458cbf" },
        { browser: "Small", visitors: 50, fill: "#89CFF0" },
        { browser: "Other", visitors: 100, fill: "#F0FFFF" },
      ];
      
      const sampleChartConfig3 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };

    // Style adjustments based on container width
    let padding = "p-4";
    let fontSize = "text-base";
    let gap = "gap-4";
    let margin = "m-4";
    let headingSize = "16px"; // Set as string value
    let lineHeight = "leading-relaxed";
    let tableWidth = "w-[50%]";
    let marginBottom = "mb-6";
    let textpadding = "p-4";
    // Apply styles based on container width
    if (width < 250) {
        padding = "p-0";
        fontSize = "2px";
        gap = "gap-2";
        margin = "m-2";
        headingSize = "5px";  // Update to pixel value
        lineHeight = "leading-tight";
        marginBottom = "mb-0";
        tableWidth = "w-[50%]"; // Table should occupy full width on smaller screens
        textpadding = "p-0";
    } else if (width >= 250 && width < 300) {
        padding = "p-3";
        fontSize = "3px";
        gap = "gap-3";
        margin = "m-2";
        marginBottom = "mb-2";
        headingSize = "8px";  // Update to pixel value
        lineHeight = "leading-normal";
        tableWidth = "w-[50%]"; // Table still takes half the width
        textpadding = "p-1";
    } else if (width >= 300) {
        padding = "p-4";
        fontSize = "14px";
        gap = "gap-4";
        margin = "m-2";
        marginBottom = "mb-6";
        headingSize = "24px";  // Set heading size for larger screens
        lineHeight = "leading-relaxed";
        textpadding = "p-2 mt-2";
        tableWidth = "w-[60%]"; // Table width remains the same for larger sizes
    }

    return (
        <div className={`flex flex-col ${lineHeight} ${padding} w-full h-full`}>
            <div className={`${gap} w-[100%] h-[50%] flex p-2 mt-2 ml-2`}>
                <div className="flex mb-4 w-[70%] h-full">
                    {/* Additional Pie Charts */}
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData1}
                            chartConfig={sampleChartConfig1}
                            containerSize={containerSize}
                            title="Assets"
                        />
                    </div>
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData2}
                            chartConfig={sampleChartConfig2}
                            containerSize={containerSize}
                            title="Categories"
                        />
                    </div>
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData3}
                            chartConfig={sampleChartConfig3}
                            containerSize={containerSize}
                            title="Equity"
                        />
                    </div>
                </div>
                <div className="w-[30%]">
                    <h1
                        className={`font-bold mt-2 text-center`}
                        style={{ fontSize: headingSize }}  // Apply headingSize to fontSize
                    >
                        Analytics
                    </h1>
                    <Analytics containerSize={containerSize} />
                </div>
            </div>
            <div className={`hii ${gap} w-[100%] h-[40%] flex mb-4`}>
                {/* Table Section */}
                <div className={`${tableWidth} mb-4`}>
                    <h1
                        className={`font-bold pl-2 mr-4 mb-2 text-center`}
                        style={{ fontSize: headingSize }}  // Apply headingSize to fontSize
                    >
                        Investments
                    </h1>
                    <div className={`w-full h-full`} style={{ fontSize }}>
                        <TableDemo containerSize={containerSize} />
                    </div>
                </div>
                <div className={`w-[40%] ml-4`}>
                    <h1 className={`font-bold mb-2 text-center`} style={{ fontSize: headingSize }}>Performance Metrics</h1>
                    <div className="flex">
                        {/* Main Pie Chart */}
                        <div className={`border rounded-lg hover:shadow-lg border-gray-600 ${margin}`}>
                            <HouseViewCard containerSize={containerSize} chartData={exampleData1} mainTitle={mainTitle1} subTitle={subTitle1} />
                        </div>
                        <div className={`flex border hover:shadow-lg rounded-lg ${margin} border-gray-600`}>
                            <div>
                                <HouseViewCard containerSize={containerSize} chartData={exampleData2} mainTitle={mainTitle2} subTitle={subTitle2} />
                            </div>
                            <div >
                                <HouseViewCard containerSize={containerSize} chartData={exampleData3} mainTitle={mainTitle3} subTitle={subTitle3} />
                            </div>
                            <div >
                                <HouseViewCard containerSize={containerSize} chartData={exampleData4} mainTitle={mainTitle4} subTitle={subTitle4} />
                            </div>
                        </div>
                        {/* Additional Pie Charts */}
                    </div>
                    <p className={`text-gray-500 m-2 ml-4 ${textpadding} rounded-lg w-[40%] text-balance`} style={{ fontSize: fontSize, backgroundColor: "#fffdd0" }}>
                        House view captures the aggregate analysis at portfolio level derived from the individual components of the portfolio.
                    </p>
                </div>
            </div>
        </div>
    );
};

export const PerformancePreviewHorizontalReverseLayout = ({
    containerSize,
}: {
    containerSize: { width: number; height: number };
}) => {
    const width = containerSize.width;
    const exampleData1 = [
        { browser: "debt", visitors: 75, fill: "#F0FFFF" },
        { browser: "equity", visitors: 400, fill: "#3d68cc" },
    ];
    const exampleData2 = [
        { browser: "debt", visitors: 90, fill: "#F0FFFF" },
        { browser: "equity", visitors: 400, fill: "#3d68cc" },
    ];
    const exampleData3 = [
        { browser: "debt", visitors: 50, fill: "#F0FFFF" },
        { browser: "equity", visitors: 420, fill: "#3d68cc" },
    ];
    const exampleData4 = [
        { browser: "debt", visitors: 30, fill: "#F0FFFF" },
        { browser: "equity", visitors: 430, fill: "#3d68cc" },
    ];
    const mainTitle1 = "4.4";
    const subTitle1 = "Overall";
    const mainTitle2 = "4.5";
    const subTitle2 = "Performance";
    const mainTitle3 = "4.3";
    const subTitle3 = "Risk";
    const mainTitle4 = "4.4";
    const subTitle4 = "Quality";


    const sampleChartData1 = [
        { browser: "Debt", visitors: 275, fill: "#89CFF0" },
        { browser: "Equity", visitors: 200, fill: "#3d68cc" },
      ];
      
      const sampleChartConfig1 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };
      const sampleChartData2 = [
        { browser: "Large Cap.", visitors: 250, fill: "#458cbf" },
        { browser: "Liquid", visitors: 250, fill: "#F0FFFF" },
        { browser: "Arbitrag", visitors: 200, fill: "#89CFF0" },
        { browser: "Large & Mid Cap.", visitors: 350, fill: "#3d68cc" },
      ];
      
      const sampleChartConfig2 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };
      const sampleChartData3 = [
        { browser: "Large", visitors: 600, fill: "#3d68cc" },
        { browser: "Mid", visitors: 300, fill: "#458cbf" },
        { browser: "Small", visitors: 50, fill: "#89CFF0" },
        { browser: "Other", visitors: 100, fill: "#F0FFFF" },
      ];
      
      const sampleChartConfig3 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };

    // Style adjustments based on container width
    let padding = "p-4";
    let fontSize = "text-base";
    let gap = "gap-4";
    let margin = "m-4";
    let headingSize = "16px"; // Set as string value
    let lineHeight = "leading-relaxed";
    let tableWidth = "w-[50%]";
    let marginBottom = "mb-6";
    let textpadding = "p-4";
    // Apply styles based on container width
    if (width < 250) {
        padding = "p-0";
        fontSize = "2px";
        gap = "gap-2";
        margin = "m-2";
        headingSize = "5px";  // Update to pixel value
        lineHeight = "leading-tight";
        marginBottom = "mb-0";
        tableWidth = "w-[50%]"; // Table should occupy full width on smaller screens
        textpadding = "p-0";
    } else if (width >= 250 && width < 300) {
        padding = "p-3";
        fontSize = "3px";
        gap = "gap-3";
        margin = "m-2";
        marginBottom = "mb-2";
        headingSize = "8px";  // Update to pixel value
        lineHeight = "leading-normal";
        tableWidth = "w-[50%]"; // Table still takes half the width
        textpadding = "p-1";
    } else if (width >= 300) {
        padding = "p-4";
        fontSize = "14px";
        gap = "gap-4";
        margin = "m-2";
        marginBottom = "mb-6";
        headingSize = "24px";  // Set heading size for larger screens
        lineHeight = "leading-relaxed";
        textpadding = "p-2 mt-2";
        tableWidth = "w-[60%]"; // Table width remains the same for larger sizes
    }

    return (
        <div className={`flex flex-col ${lineHeight} ${padding} w-full h-full`}>
            <div className={`hii ${gap} w-[100%] h-[50%] flex mb-6`}>
                {/* Table Section */}
                <div className={`w-[40%] `}>
                    <h1 className={`font-bold mb-2 text-center`} style={{ fontSize: headingSize }}>Performance Metrics</h1>
                    <div className="flex">
                        {/* Main Pie Chart */}
                        <div className={`border rounded-lg hover:shadow-lg border-gray-600 ${margin}`}>
                            <HouseViewCard containerSize={containerSize} chartData={exampleData1} mainTitle={mainTitle1} subTitle={subTitle1} />
                        </div>
                        <div className={`flex border hover:shadow-lg rounded-lg ${margin} border-gray-600`}>
                            <div>
                                <HouseViewCard containerSize={containerSize} chartData={exampleData2} mainTitle={mainTitle2} subTitle={subTitle2} />
                            </div>
                            <div >
                                <HouseViewCard containerSize={containerSize} chartData={exampleData3} mainTitle={mainTitle3} subTitle={subTitle3} />
                            </div>
                            <div >
                                <HouseViewCard containerSize={containerSize} chartData={exampleData4} mainTitle={mainTitle4} subTitle={subTitle4} />
                            </div>
                        </div>
                        {/* Additional Pie Charts */}
                    </div>
                    <p className={`text-gray-500 m-2 ml-4 ${textpadding} rounded-lg w-[40%] text-balance`} style={{ fontSize: fontSize, backgroundColor: "#fffdd0" }}>
                        House view captures the aggregate analysis at portfolio level derived from the individual components of the portfolio.
                    </p>
                </div>
                <div className={`${tableWidth} mb-4 ml-4`}>
                    <h1
                        className={`font-bold pl-2 mr-4 mb-2 text-center`}
                        style={{ fontSize: headingSize }}  // Apply headingSize to fontSize
                    >
                        Investments
                    </h1>
                    <div className={`w-full h-full`} style={{ fontSize }}>
                        <TableDemo containerSize={containerSize} />
                    </div>
                </div>
            </div>
            <div className={`${gap} w-[100%] h-[50%] flex p-2 pt-0 mt-2 ml-4`}>
                <div className="flex mb-4 w-[70%] h-full">
                    {/* Additional Pie Charts */}
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData1}
                            chartConfig={sampleChartConfig1}
                            containerSize={containerSize}
                            title="Assets"
                        />
                    </div>
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData2}
                            chartConfig={sampleChartConfig2}
                            containerSize={containerSize}
                            title="Categories"
                        />
                    </div>
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData3}
                            chartConfig={sampleChartConfig3}
                            containerSize={containerSize}
                            title="Equity"
                        />
                    </div>
                </div>
                <div className="w-[30%]">
                    <h1
                        className={`font-bold mt-2 text-center`}
                        style={{ fontSize: headingSize }}  // Apply headingSize to fontSize
                    >
                        Analytics
                    </h1>
                    <Analytics containerSize={containerSize} />
                </div>
            </div>
        </div>
    );
};

export const PerformancePreviewVerticalReverseLayout = ({
    containerSize,
}: {
    containerSize: { width: number; height: number };
}) => {
    const width = containerSize.width;
    const exampleData1 = [
        { browser: "debt", visitors: 75, fill: "#F0FFFF" },
        { browser: "equity", visitors: 400, fill: "#3d68cc" },
    ];
    const exampleData2 = [
        { browser: "debt", visitors: 90, fill: "#F0FFFF" },
        { browser: "equity", visitors: 400, fill: "#3d68cc" },
    ];
    const exampleData3 = [
        { browser: "debt", visitors: 50, fill: "#F0FFFF" },
        { browser: "equity", visitors: 420, fill: "#3d68cc" },
    ];
    const exampleData4 = [
        { browser: "debt", visitors: 30, fill: "#F0FFFF" },
        { browser: "equity", visitors: 430, fill: "#3d68cc" },
    ];
    const mainTitle1 = "4.4";
    const subTitle1 = "Overall";
    const mainTitle2 = "4.5";
    const subTitle2 = "Performance";
    const mainTitle3 = "4.3";
    const subTitle3 = "Risk";
    const mainTitle4 = "4.4";
    const subTitle4 = "Quality";


    const sampleChartData1 = [
        { browser: "Debt", visitors: 275, fill: "#89CFF0" },
        { browser: "Equity", visitors: 200, fill: "#3d68cc" },
      ];
      
      const sampleChartConfig1 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };
      const sampleChartData2 = [
        { browser: "Large Cap.", visitors: 250, fill: "#458cbf" },
        { browser: "Liquid", visitors: 250, fill: "#F0FFFF" },
        { browser: "Arbitrag", visitors: 200, fill: "#89CFF0" },
        { browser: "Large & Mid Cap.", visitors: 350, fill: "#3d68cc" },
      ];
      
      const sampleChartConfig2 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };
      const sampleChartData3 = [
        { browser: "Large", visitors: 600, fill: "#3d68cc" },
        { browser: "Mid", visitors: 300, fill: "#458cbf" },
        { browser: "Small", visitors: 50, fill: "#89CFF0" },
        { browser: "Other", visitors: 100, fill: "#F0FFFF" },
      ];
      
      const sampleChartConfig3 = {
        visitors: {
          label: "Visitors",
        },
        debt: {
          label: "Debt",
          color: "#458cbf",
        },
        equity: {
          label: "Equity",
          color: "#3d68cc",
        },
      };

    // Style adjustments based on container width
    let padding = "p-4";
    let fontSize = "text-base";
    let gap = "gap-4";
    let margin = "m-4";
    let headingSize = "16px"; // Set as string value
    let lineHeight = "leading-relaxed";
    let tableWidth = "w-[50%]";
    let marginBottom = "mb-6";
    let textpadding = "p-4";
    // Apply styles based on container width
    if (width < 250) {
        padding = "p-0";
        fontSize = "2px";
        gap = "gap-2";
        margin = "m-2";
        headingSize = "5px";  // Update to pixel value
        lineHeight = "leading-tight";
        marginBottom = "mb-0";
        tableWidth = "w-[50%]"; // Table should occupy full width on smaller screens
        textpadding = "p-0";
    } else if (width >= 250 && width < 300) {
        padding = "p-3";
        fontSize = "3px";
        gap = "gap-3";
        margin = "m-2";
        marginBottom = "mb-2";
        headingSize = "8px";  // Update to pixel value
        lineHeight = "leading-normal";
        tableWidth = "w-[50%]"; // Table still takes half the width
        textpadding = "p-1";
    } else if (width >= 300) {
        padding = "p-4";
        fontSize = "14px";
        gap = "gap-4";
        margin = "m-2";
        marginBottom = "mb-6";
        headingSize = "24px";  // Set heading size for larger screens
        lineHeight = "leading-relaxed";
        textpadding = "p-2 mt-2";
        tableWidth = "w-[60%]"; // Table width remains the same for larger sizes
    }

    return (
        <div className={`flex flex-col ${lineHeight} ${padding} w-full h-full`}>
            <div className={`${gap} w-[100%] h-[50%] flex p-2 mt-2 ml-2`}>
                <div className="flex mb-4 w-[70%] h-full">
                    {/* Additional Pie Charts */}
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData1}
                            chartConfig={sampleChartConfig1}
                            containerSize={containerSize}
                            title="Assets"
                        />
                    </div>
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData2}
                            chartConfig={sampleChartConfig2}
                            containerSize={containerSize}
                            title="Categories"
                        />
                    </div>
                    <div>
                        <PieChartDemo
                            chartData={sampleChartData3}
                            chartConfig={sampleChartConfig3}
                            containerSize={containerSize}
                            title="Equity"
                        />
                    </div>
                </div>
                <div className="w-[30%]">
                    <h1
                        className={`font-bold mt-2 text-center`}
                        style={{ fontSize: headingSize }}  // Apply headingSize to fontSize
                    >
                        Analytics
                    </h1>
                    <Analytics containerSize={containerSize} />
                </div>
            </div>
            <div className={`hii ${gap} w-[100%] h-[40%] flex mb-4`}>
                {/* Table Section */}
                <div className={`w-[40%]`}>
                    <h1 className={`font-bold mb-2 text-center`} style={{ fontSize: headingSize }}>Performance Metrics</h1>
                    <div className="flex">
                        {/* Main Pie Chart */}
                        <div className={`border rounded-lg hover:shadow-lg border-gray-600 ${margin}`}>
                            <HouseViewCard containerSize={containerSize} chartData={exampleData1} mainTitle={mainTitle1} subTitle={subTitle1} />
                        </div>
                        <div className={`flex border hover:shadow-lg rounded-lg ${margin} border-gray-600`}>
                            <div>
                                <HouseViewCard containerSize={containerSize} chartData={exampleData2} mainTitle={mainTitle2} subTitle={subTitle2} />
                            </div>
                            <div >
                                <HouseViewCard containerSize={containerSize} chartData={exampleData3} mainTitle={mainTitle3} subTitle={subTitle3} />
                            </div>
                            <div >
                                <HouseViewCard containerSize={containerSize} chartData={exampleData4} mainTitle={mainTitle4} subTitle={subTitle4} />
                            </div>
                        </div>
                        {/* Additional Pie Charts */}
                    </div>
                    <p className={`text-gray-500 m-2 ml-4 ${textpadding} rounded-lg w-[40%] text-balance`} style={{ fontSize: fontSize, backgroundColor: "#fffdd0" }}>
                        House view captures the aggregate analysis at portfolio level derived from the individual components of the portfolio.
                    </p>
                </div>
                <div className={`${tableWidth} mb-4 ml-4`}>
                    <h1
                        className={`font-bold pl-2 mr-4 mb-2 text-center`}
                        style={{ fontSize: headingSize }}  // Apply headingSize to fontSize
                    >
                        Investments
                    </h1>
                    <div className={`w-full h-full`} style={{ fontSize }}>
                        <TableDemo containerSize={containerSize} />
                    </div>
                </div>
            </div>
        </div>
    );
};
