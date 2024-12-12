import React, { useEffect, useRef, useState } from "react";
import { PortfolioAllocationHorizontalLayout, PortfolioAllocationVerticalLayout, PortfolioAllocationVerticalLayoutWithTextArea } from "@/layouts/PortfolioAllocationLayouts";
import EditableTextArea from '@/components/EditableTextArea';
import { useRouter } from 'next/router';

interface PortfolioAllocationProps {
  layout: 'horizontal' | 'vertical' | 'verticalWithTextArea';
  backgroundColor?: string;
  backgroundImage?: string;
}

const PortfolioAllocation: React.FC<PortfolioAllocationProps> = ({
  layout,
  backgroundColor,
  backgroundImage
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [containerSize, setContainerSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const isReadOnly = router.pathname.includes('/dashboard');

  const backgroundStyle = React.useMemo(() => {
    if (backgroundColor) {
      return {
        backgroundColor,
        backgroundImage: 'none',
      };
    }
    if (backgroundImage) {
      return {
        backgroundImage: `url(${backgroundImage})`,
        backgroundColor: 'transparent',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundBlendMode: 'overlay',
      };
    }
    return {
      backgroundColor: 'white',
      backgroundImage: 'none',
    };
  }, [backgroundColor, backgroundImage]);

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
    const layouts: Record<'horizontal' | 'vertical' | 'verticalWithTextArea', JSX.Element> = {
      horizontal: (
        <PortfolioAllocationHorizontalLayout containerSize={containerSize} />
      ),
      vertical: (
        <PortfolioAllocationVerticalLayout containerSize={containerSize} />
      ),
      verticalWithTextArea: (
        <PortfolioAllocationVerticalLayoutWithTextArea 
          containerSize={containerSize} 
          readOnly={isReadOnly}
        />
      ),
    };

    return layouts[layout] || null;
  };

  return (
    <div
      ref={containerRef}
      className="h-full w-full relative"
      style={backgroundStyle}
    >
      {renderLayout()}
    </div>
  );
};

export default PortfolioAllocation;
