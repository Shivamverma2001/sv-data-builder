import React from 'react';
// import CardDemo from './CardDemo'; // Replace with your actual card component
import DataTableDemo from '../components/ui/DataTableDemo'; // Replace with your table component
import AreaChartDemo from '@/components/ui/AreaChartDemo';
import { useState, useEffect } from 'react';
import RichTextEditor from '@/components/RichTextEditor';
import EditableTextArea from '@/components/EditableTextArea';
import PersistentEditableTextArea from '@/components/PersistentEditableTextArea';
import { useRouter } from 'next/router';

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
            <div className="w-full h-[40%]">
                <div className="w-full h-[40%]">
                    <DataTableDemo containerSize={containerSize} className="h-[70%]" />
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

export const PortfolioAllocationVerticalLayoutWithTextArea = ({
    containerSize,
    readOnly = false
}: {
    containerSize: { width: number; height: number };
    readOnly?: boolean;
}) => {
    const width = containerSize.width;
    const router = useRouter();
    const isReadOnly = router.pathname.includes('/dashboard');
    const [key, setKey] = useState(0);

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
            <div className="w-full h-[40%]">
                <div className="w-full hiii">
                    <DataTableDemo containerSize={containerSize} />
                </div>
            </div>
            <div className={`w-full h-[50%] flex flex-col gap-4`}>
                <div className="w-[100%] h-[50%]">
                    <AreaChartDemo containerSize={{
                        ...containerSize,
                        width: containerSize.width * 0.7
                    }} />
                    <div className="w-[90%] mt-4 h-[75%] pl-4">
                        <h3 className="text-lg font-semibold mb-2">Comments</h3>
                        <PersistentEditableTextArea
                            key={key}
                            storageKey="portfolioChartComment"
                            className="h-[100%] w-[100%]"
                            placeholder="Add chart comments here..."
                            readOnly={isReadOnly}
                            onDelete={() => {
                                localStorage.removeItem('portfolioChartComment');
                                setKey(prev => prev + 1);
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};