import React, { useEffect, useRef, useState } from "react";
import { LayoutHorizontal, LayoutVertical, LayoutReverseHorizontal } from "../layouts/CoverSlideLayout";
import { CoverSlideData } from '../types/CoverSlideData';

interface CoverSlideProps {
  backgroundImage?: string;
  backgroundColor?: string;
  layout: "horizontal" | "vertical" | "horizontalReverse";
  coverData: CoverSlideData;
}

const CoverSlide: React.FC<CoverSlideProps> = ({
  backgroundImage = "/coverImage1.png",
  backgroundColor,
  layout,
  coverData,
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
        <LayoutHorizontal containerSize={containerSize} coverData={coverData} />
      ),
      vertical: (
        <LayoutVertical containerSize={containerSize} coverData={coverData} />
      ),
      horizontalReverse: (
        <LayoutReverseHorizontal  containerSize={containerSize} coverData={coverData} />
      ),
    };

    return layouts[layout] || null;
  };

  return (
    <div
      ref={containerRef}
      className="h-full w-full bg-cover bg-center"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundColor: backgroundColor,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
      }}
    >
      {renderLayout()}
    </div>
  );
};

export default CoverSlide;
