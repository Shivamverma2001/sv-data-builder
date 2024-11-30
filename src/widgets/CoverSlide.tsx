import React, { useEffect, useRef, useState } from "react";
import { LayoutHorizontal, LayoutVertical, LayoutReverseHorizontal } from "../layouts/CoverSlideLayout";

interface CoverSlideProps {
  backgroundImage?: string;
  layout: "horizontal" | "vertical" | "reverseHorizontal";
}

const CoverSlide: React.FC<CoverSlideProps> = ({
  backgroundImage = "/coverImage1.png",
  layout,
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
        <LayoutHorizontal containerSize={containerSize} />
      ),
      vertical: (
        <LayoutVertical containerSize={containerSize} />
      ),
      reverseHorizontal: (
        <LayoutReverseHorizontal  containerSize={containerSize} />
      ),
    };

    return layouts[layout] || null;
  };

  return (
    <div
      ref={containerRef}
      className="h-full w-full bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover', // Ensures the full image is shown
        backgroundRepeat: 'no-repeat', // Prevents the image from repeating if it's smaller than the div
        backgroundPosition: 'center', // Centers the image within the div
      }}
    >
      {renderLayout()}
    </div>
  );
};

export default CoverSlide;
