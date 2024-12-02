import React from "react";
import PieDemo from "../components/ui/PieChartDemo";
import TableDemo from "../components/ui/TableDemo";

export const PerformancePreviewHorizontalLayout = ({
    containerSize,
}: {
    containerSize: { width: number; height: number };
}) => {
    const width = containerSize.width;

    // Style adjustments based on container width
    let padding = "p-4";
    let fontSize = "text-base";
    let gap = "gap-4";
    let margin = "m-4";
    let headingSize = "16px"; // Set as string value
    let lineHeight = "leading-relaxed";
    let tableWidth = "w-[50%]";

    // Apply styles based on container width
    if (width < 250) {
        padding = "p-2";
        fontSize = "text-xs";
        gap = "gap-2";
        margin = "m-2";
        headingSize = "5px";  // Update to pixel value
        lineHeight = "leading-tight";
        tableWidth = "w-[50%]"; // Table should occupy full width on smaller screens
    } else if (width >= 250 && width < 300) {
        padding = "p-3";
        fontSize = "text-sm";
        gap = "gap-3";
        margin = "m-3";
        headingSize = "8px";  // Update to pixel value
        lineHeight = "leading-normal";
        tableWidth = "w-[50%]"; // Table still takes half the width
    } else if (width >= 300) {
        padding = "p-4";
        fontSize = "text-base";
        gap = "gap-4";
        margin = "m-4";
        headingSize = "24px";  // Set heading size for larger screens
        lineHeight = "leading-relaxed";
        tableWidth = "w-[50%]"; // Table width remains the same for larger sizes
    }

    return (
        <div className={`flex flex-col ${lineHeight} ${padding} w-full h-full`}>
            <div className={`mb-6 ${gap} w-full h-[50%]`}>
                {/* Table Section */}
                <div className={`${tableWidth} mb-4`}>
                    <h1
                        className={`font-bold mr-4 mb-2`}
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
