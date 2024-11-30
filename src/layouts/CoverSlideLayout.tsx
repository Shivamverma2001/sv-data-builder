import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export const LayoutHorizontal = ({
  containerSize,
}: {
  containerSize: { width: number; height: number };
}) => {
  const width = containerSize.width;
  let padding = 'p-4';
  let fontSize = 'text-base';
  let gap = 'gap-4';
  let margin = 'm-4';
  let heading = '24px';
  
  let lineHeight = 'leading-relaxed'; // Default line height

  // Apply styles based on different width ranges
  if (width < 250) {
    padding = '8px';
    fontSize = '2px';
    gap = 'gap-3';
    margin = '3px'; // Set margin to 0 for small screens
    heading = '5px';
    lineHeight = 'leading-tight'; // Tighter line height for smaller screens
  } else if (width >= 250 && width < 300) {
    padding = '16px';
    fontSize = '5px';
    gap = 'gap-3';
    margin = '7px';
    heading = '9px';
    lineHeight = 'leading-relaxed'; // Medium line height
  } else {
    padding = '20px';
    fontSize = '16px';
    gap = 'gap-4';
    margin = '20px';
    heading = '20px';
    lineHeight = 'leading-loose'; // Looser line height for larger screens
  }

  return (
      <div
        className={`flex-1 flex flex-col justify-center items-start ${lineHeight}`}
        style={{ 
            padding : padding,
            color: "white"
          }}
      >
        <div className="font-bold" style={{fontSize: heading,}}>Portfolio Valuation</div>
        <div className="text-gray-600 font-normal" style={{marginBottom:margin, fontSize: fontSize,}}>Mr Client 316</div>
        <div style={{marginBottom:margin, fontSize: fontSize,}}> <span className="font-bold">From the period </span> <span className="text-gray-500 font-normal">02-Jan-24 to 14-Jun-24</span></div>
        <div style={{marginBottom:margin, fontSize: fontSize,}}> <span className="font-bold">Valuation Currency:</span> <span className="text-gray-500 font-normal">USD</span></div>
        <div style={{marginBottom:margin, fontSize: fontSize,}}> <span className="font-bold">Risk Profile:</span> <span className="text-gray-500 font-normal">Moderate</span></div>
        <div className="font-bold" style={{fontSize: fontSize,}}>Accounts:</div>
        <div className="text-gray-500 font-normal" style={{fontSize: fontSize,}}>JB UAE/Swiss - 03150943</div>
      </div>
  );
};

export const LayoutVertical = ({
    containerSize,
  }: {
    containerSize: { width: number; height: number };
  }) => {
    const width = containerSize.width;
    let padding = 'p-4';
    let fontSize = 'text-base';
    let gap = 'gap-4';
    let margin = 'm-4';
    let heading = '24px';
    let lineHeight = 'leading-relaxed'; // Default line height
  
    // Apply styles based on different width ranges
    if (width < 250) {
      padding = '8px';
      fontSize = '2px';
      gap = 'gap-3';
      margin = '3px'; // Set margin to 0 for small screens
      heading = '5px';
      lineHeight = 'leading-tight'; // Tighter line height for smaller screens
    } else if (width >= 250 && width < 300) {
      padding = '16px';
      fontSize = '5px';
      gap = 'gap-3';
      margin = '7px';
      heading = '9px';
      lineHeight = 'leading-relaxed'; // Medium line height
    } else {
      padding = '20px';
      fontSize = '16px';
      gap = 'gap-4';
      margin = '20px';
      heading = '20px';
      lineHeight = 'leading-loose'; // Looser line height for larger screens
    }
  
    return (
        <div
          className={`flex flex-col justify-center h-full items-end ${lineHeight}`}
          style={{ 
              padding : padding,
              color: "white"
            }}
        >
          <div className="font-bold" style={{fontSize: heading,}}>Portfolio Valuation</div>
        <div className="text-gray-600 font-normal" style={{marginBottom:margin, fontSize: fontSize,}}>Mr Client 316</div>
        <div style={{marginBottom:margin, fontSize: fontSize,}}> <span className="font-bold">From the period </span> <span className="text-gray-500 font-normal">02-Jan-24 to 14-Jun-24</span></div>
        <div style={{marginBottom:margin, fontSize: fontSize,}}> <span className="font-bold">Valuation Currency:</span> <span className="text-gray-500 font-normal">USD</span></div>
        <div style={{marginBottom:margin, fontSize: fontSize,}}> <span className="font-bold">Risk Profile:</span> <span className="text-gray-500 font-normal">Moderate</span></div>
        <div className="font-bold" style={{fontSize: fontSize,}}>Accounts:</div>
        <div className="text-gray-500 font-normal" style={{fontSize: fontSize,}}>JB UAE/Swiss - 03150943</div>
      </div>
    );
  };

  export const LayoutReverseHorizontal = ({
    containerSize,
  }: {
    containerSize: { width: number; height: number };
  }) => {
    const width = containerSize.width;
    let padding = 'p-4';
    let fontSize = 'text-base';
    let gap = 'gap-4';
    let margin = 'm-4';
    let heading = '24px';
    let lineHeight = 'leading-relaxed'; // Default line height
  
    // Apply styles based on different width ranges
    if (width < 250) {
      padding = '8px';
      fontSize = '2px';
      gap = 'gap-3';
      margin = '3px'; // Set margin to 0 for small screens
      heading = '5px';
      lineHeight = 'leading-tight'; // Tighter line height for smaller screens
    } else if (width >= 250 && width < 300) {
      padding = '16px';
      fontSize = '5px';
      gap = 'gap-3';
      margin = '7px';
      heading = '9px';
      lineHeight = 'leading-relaxed'; // Medium line height
    } else {
      padding = '20px';
      fontSize = '16px';
      gap = 'gap-4';
      margin = '20px';
      heading = '20px';
      lineHeight = 'leading-loose'; // Looser line height for larger screens
    }
  
    return (
        <div
          className={`flex-1 h-full flex flex-col ${lineHeight}`}
          style={{ 
              padding : padding,
              color: "white",
              alignItems:"flex-end"
            }}
        >
        <div className="font-bold" style={{fontSize: heading,}}>Portfolio Valuation</div>
        <div className="text-gray-600 font-normal" style={{marginBottom:margin, fontSize: fontSize,}}>Mr Client 316</div>
        <div style={{marginBottom:margin, fontSize: fontSize,}}> <span className="font-bold">From the period </span> <span className="text-gray-500 font-normal">02-Jan-24 to 14-Jun-24</span></div>
        <div style={{marginBottom:margin, fontSize: fontSize,}}> <span className="font-bold">Valuation Currency:</span> <span className="text-gray-500 font-normal">USD</span></div>
        <div style={{marginBottom:margin, fontSize: fontSize,}}> <span className="font-bold">Risk Profile:</span> <span className="text-gray-500 font-normal">Moderate</span></div>
        <div className="font-bold" style={{fontSize: fontSize,}}>Accounts:</div>
        <div className="text-gray-500 font-normal" style={{fontSize: fontSize,}}>JB UAE/Swiss - 03150943</div>
      </div>
    );
  };