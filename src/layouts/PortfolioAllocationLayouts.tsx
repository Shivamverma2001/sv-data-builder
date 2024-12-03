import React from 'react';
// import CardDemo from './CardDemo'; // Replace with your actual card component
import DataTableDemo from '../components/ui/DataTableDemo'; // Replace with your table component
import AreaChartDemo from '@/components/ui/AreaChartDemo';

export const PortfolioAllocationHorizontalLayout = ({
    containerSize,
}: {
    containerSize: { width: number; height: number };
}) => {
    const width = containerSize.width;

    // Style adjustments based on container width
    let padding = "p-4";
    let fontSize = "text-base";
    let gap = "gap-4";
    let headingSize = "16px";
    let cardMargin = "m-2";

    if (width < 300) {
        padding = "p-2";
        fontSize = "text-sm";
        gap = "gap-2";
        headingSize = "12px";
        cardMargin = "m-1";
    } else if (width >= 300 && width < 600) {
        padding = "p-3";
        fontSize = "text-base";
        gap = "gap-3";
        headingSize = "14px";
        cardMargin = "m-2";
    }

    return (
        <div className={`flex flex-col ${padding} gap-1 w-full h-full`}>
            {/* First Row: Cards */}
            <div className={`w-full h-[50%] mb-1`}>
                <AreaChartDemo containerSize={containerSize} />
            </div>

            {/* Second Row: Table */}
            <div className="w-full h-[50%]">
                <div className="w-full hiii">
                    <DataTableDemo containerSize={containerSize} />
                </div>
            </div>
        </div>
    );
};

export const PortfolioAllocationVerticalLayout = ({
    containerSize,
}: {
    containerSize: { width: number; height: number };
}) => {
    const width = containerSize.width;

    // Style adjustments based on container width
    let padding = "p-4";
    let fontSize = "text-base";
    let gap = "gap-4";
    let headingSize = "16px";
    let cardMargin = "m-2";

    if (width < 300) {
        padding = "p-2";
        fontSize = "text-sm";
        gap = "gap-2";
        headingSize = "12px";
        cardMargin = "m-1";
    } else if (width >= 300 && width < 600) {
        padding = "p-3";
        fontSize = "text-base";
        gap = "gap-3";
        headingSize = "24px";
        cardMargin = "m-2";
    }

    return (
        <div className={`flex flex-col ${padding} gap-1 w-full h-full`}>
            <div className="w-full h-[50%]">
                <div className="w-full hiii">
                    <DataTableDemo containerSize={containerSize} />
                </div>
            </div>
            <div className={`w-full h-[50%] mb-1`}>
                <AreaChartDemo containerSize={containerSize} />
            </div>
        </div>
    );
};