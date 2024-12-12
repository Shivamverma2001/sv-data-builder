import React from 'react';
// import CardDemo from './CardDemo'; // Replace with your actual card component
import DataTableDemo from '../components/ui/DataTableDemo'; // Replace with your table component
import AreaChartDemo from '@/components/ui/AreaChartDemo';
import { useState, useEffect } from 'react';
import TextEditor from '@/components/TextEditor';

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

export const PortfolioAllocationVerticalLayoutWithTextArea = ({
    containerSize,
}: {
    containerSize: { width: number; height: number };
}) => {
    const width = containerSize.width;
    const [comment, setComment] = useState('');
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    
    useEffect(() => {
        const savedComment = localStorage.getItem('portfolioAreaComment');
        if (savedComment) {
            setComment(savedComment);
        }
    }, []);
    
    useEffect(() => {
        localStorage.setItem('portfolioAreaComment', comment);
    }, [comment]);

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
            <div className={`w-full h-[50%] mb-1 flex flex-col gap-4`}>
                <div className="w-[100%] h-[50%]">
                    <AreaChartDemo containerSize={{
                        ...containerSize,
                        width: containerSize.width * 0.7
                    }} />
                </div>
                <div className="h-[50%] flex flex-col">
                    <h3 className="text-lg font-semibold mb-2">Comments</h3>
                    <div
                        onClick={() => setIsEditorOpen(true)}
                        className="flex-1 w-full p-3 border rounded-lg bg-white shadow-inner resize-none 
                            focus:outline-none focus:ring-2 focus:ring-blue-500 overflow-auto cursor-text
                            text-sm hover:shadow-md transition-shadow duration-200"
                    >
                        {comment ? (
                            <div dangerouslySetInnerHTML={{ __html: comment }} />
                        ) : (
                            <p className="text-gray-400 text-sm">Add your comments here...</p>
                        )}
                    </div>
                </div>
            </div>
            {isEditorOpen && (
                <TextEditor
                    initialContent={comment}
                    onSave={(newContent) => {
                        setComment(newContent);
                        localStorage.setItem('portfolioAreaComment', newContent);
                    }}
                    onClose={() => setIsEditorOpen(false)}
                />
            )}
        </div>
    );
};