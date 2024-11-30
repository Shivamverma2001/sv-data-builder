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
  
  let lineHeight = 'leading-relaxed'; // Default line height

  // Apply styles based on different width ranges
  if (width < 250) {
    padding = '8px';
    fontSize = '2px';
    gap = 'gap-3';
    margin = '3px'; // Set margin to 0 for small screens
    
    lineHeight = 'leading-tight'; // Tighter line height for smaller screens
  } else if (width >= 250 && width < 300) {
    padding = '16px';
    fontSize = '5px';
    gap = 'gap-3';
    margin = '7px';
    
    lineHeight = 'leading-relaxed'; // Medium line height
  } else {
    padding = '20px';
    fontSize = '16px';
    gap = 'gap-4';
    margin = '20px';
    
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
        <div className="font-semibold" style={{fontSize: fontSize,}}>Portfolio Valuation</div>
        <div className="text-gray-600" style={{marginBottom:margin, fontSize: fontSize,}}>Mr Client 316</div>
        <div className="font-semibold" style={{fontSize: fontSize,}}>From the period <span className="text-gray-500">02-Jan-24 to 14-Jun-24</span></div>
        <div className="font-semibold" style={{fontSize: fontSize,}}>Valuation Currency: <span className="text-gray-500">USD</span></div>
        <div className="font-semibold" style={{marginBottom:margin, fontSize: fontSize,}}>Risk Profile: <span className="text-gray-500">Moderate</span></div>
        <div className="font-semibold" style={{fontSize: fontSize,}}>Accounts:</div>
        <div className="text-gray-500" style={{fontSize: fontSize,}}>JB UAE/Swiss - 03150943</div>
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
    
    let lineHeight = 'leading-relaxed'; // Default line height
  
    // Apply styles based on different width ranges
    if (width < 250) {
      padding = '8px';
      fontSize = '2px';
      gap = 'gap-3';
      margin = '3px'; // Set margin to 0 for small screens
      
      lineHeight = 'leading-tight'; // Tighter line height for smaller screens
    } else if (width >= 250 && width < 400) {
      padding = '16px';
      fontSize = '5px';
      gap = 'gap-3';
      margin = '7px';
      
      lineHeight = 'leading-relaxed'; // Medium line height
    } else {
      padding = '20px';
      fontSize = '16px';
      gap = 'gap-4';
      margin = '20px';
      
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
          <div className="font-semibold" style={{fontSize: fontSize,}}>Portfolio Valuation</div>
          <div className="text-gray-600" style={{marginBottom:margin, fontSize: fontSize,}}>Mr Client 316</div>
          <div className="font-semibold" style={{fontSize: fontSize,}}>From the period <span className="text-gray-500">02-Jan-24 to 14-Jun-24</span></div>
          <div className="font-semibold" style={{fontSize: fontSize,}}>Valuation Currency: <span className="text-gray-500">USD</span></div>
          <div className="font-semibold" style={{marginBottom:margin, fontSize: fontSize,}}>Risk Profile: <span className="text-gray-500">Moderate</span></div>
          <div className="font-semibold" style={{fontSize: fontSize,}}>Accounts:</div>
          <div className="text-gray-500" style={{fontSize: fontSize,}}>JB UAE/Swiss - 03150943</div>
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
    
    let lineHeight = 'leading-relaxed'; // Default line height
  
    // Apply styles based on different width ranges
    if (width < 250) {
      padding = '8px';
      fontSize = '2px';
      gap = 'gap-3';
      margin = '3px'; // Set margin to 0 for small screens
      
      lineHeight = 'leading-tight'; // Tighter line height for smaller screens
    } else if (width >= 250 && width < 400) {
      padding = '16px';
      fontSize = '5px';
      gap = 'gap-3';
      margin = '7px';
      
      lineHeight = 'leading-relaxed'; // Medium line height
    } else {
      padding = '20px';
      fontSize = '16px';
      gap = 'gap-4';
      margin = '20px';
      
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
          <div className="font-semibold" style={{fontSize: fontSize,}}>Portfolio Valuation</div>
          <div className="text-gray-600" style={{marginBottom:margin, fontSize: fontSize,}}>Mr Client 316</div>
          <div className="font-semibold" style={{fontSize: fontSize,}}>From the period <span className="text-gray-500">02-Jan-24 to 14-Jun-24</span></div>
          <div className="font-semibold" style={{fontSize: fontSize,}}>Valuation Currency: <span className="text-gray-500">USD</span></div>
          <div className="font-semibold" style={{marginBottom:margin, fontSize: fontSize,}}>Risk Profile: <span className="text-gray-500">Moderate</span></div>
          <div className="font-semibold" style={{fontSize: fontSize,}}>Accounts:</div>
          <div className="text-gray-500" style={{fontSize: fontSize,}}>JB UAE/Swiss - 03150943</div>
        </div>
    );
  };