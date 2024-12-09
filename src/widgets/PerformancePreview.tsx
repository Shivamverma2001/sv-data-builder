import React, { useEffect, useRef, useState } from "react";
import { PerformancePreviewHorizontalLayout, PerformancePreviewVerticalLayout, PerformancePreviewHorizontalReverseLayout, PerformancePreviewVerticalReverseLayout } from '../layouts/PerformancePreviewLayout';
interface PerformancePreviewProps {
  layout: "horizontal" | "vertical" | "horizontalReverse" | "verticalReverse";
  backgroundColor?: string;
  backgroundImage?: string;
}

const PerformancePreview: React.FC<PerformancePreviewProps> = ({
  layout,
  backgroundColor,
  backgroundImage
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
    const layouts: Record<PerformancePreviewProps['layout'], JSX.Element> = {
      horizontal: (
        <PerformancePreviewHorizontalLayout containerSize={containerSize} />
      ),
      vertical: (
        <PerformancePreviewVerticalLayout containerSize={containerSize} />
      ),
      horizontalReverse: (
        <PerformancePreviewHorizontalReverseLayout containerSize={containerSize} />
      ),
      verticalReverse: (
        <PerformancePreviewVerticalReverseLayout containerSize={containerSize} />
      ),
    };

    return layouts[layout] || null;
  };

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

export default PerformancePreview;
