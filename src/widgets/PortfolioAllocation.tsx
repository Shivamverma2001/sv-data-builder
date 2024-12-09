import React, { useEffect, useRef, useState } from "react";
import { PortfolioAllocationHorizontalLayout, PortfolioAllocationVerticalLayout } from "@/layouts/PortfolioAllocationLayouts";
interface PortfolioAllocationProps {
  layout: string;
  backgroundColor?: string;
}

const PortfolioAllocation: React.FC<PortfolioAllocationProps> = ({
  layout,
  backgroundColor
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });


  // Update container size dynamically
  const updateContainerSize = () => {
    if (containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect();
      setContainerSize({ width, height });
    }
  };

  useEffect(() => {
    updateContainerSize();
    window.addEventListener("resize", updateContainerSize);

    return () => {
      window.removeEventListener("resize", updateContainerSize);
    };
  }, []);

  const renderLayout = () => {
    const layouts = {
      horizontal: (
        <PortfolioAllocationHorizontalLayout containerSize={containerSize} />
      ),
      vertical: (
        <PortfolioAllocationVerticalLayout containerSize={containerSize} />
      ),
    };

    return layouts[layout] || null;
  };

  return (
    <div
  ref={containerRef}
  className="h-full w-full relative"
  style={{ backgroundColor }}
>
    {renderLayout()}
</div>
  );
};

export default PortfolioAllocation;
