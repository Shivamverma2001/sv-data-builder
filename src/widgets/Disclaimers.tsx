import React, { useEffect, useRef, useState } from "react";
import { DisclaimersHorizontalLayout, DisclaimersVerticalLayout } from "@/layouts/DisclaimersLayout";

interface DisclaimersProps {
  layout: "horizontal" | "vertical";
  backgroundColor?: string;
  backgroundImage?: string;
}

const Disclaimers: React.FC<DisclaimersProps> = ({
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
    if (layout === "horizontal") {
      return <DisclaimersHorizontalLayout containerSize={containerSize} />;
    } else if (layout === "vertical") {
      return <DisclaimersVerticalLayout containerSize={containerSize} />;
    }
    return null;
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

export default Disclaimers; 