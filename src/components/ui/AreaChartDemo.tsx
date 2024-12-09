"use client";

import { TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

// Sample chart data for bonds and equity
const chartData = [
  { month: "January", bonds: 186, equity: 80 },
  { month: "February", bonds: 305, equity: 200 },
  { month: "March", bonds: 237, equity: 120 },
  { month: "April", bonds: 73, equity: 190 },
  { month: "May", bonds: 209, equity: 130 },
  { month: "June", bonds: 214, equity: 140 },
];

// Chart configuration for bonds and equity
const chartConfig = {
  bonds: {
    label: "Bonds",
    color: "#458cbf", // You can customize the color for bonds
  },
  equity: {
    label: "Equity",
    color: "#3d68cc", // You can customize the color for equity
  },
} satisfies ChartConfig;

// AreaChartDemo component with bonds and equity data
interface AreaChartDemoProps {
  containerSize?: { width: number };  // Updated type to match actual usage
}

const AreaChartDemo: React.FC<AreaChartDemoProps> = ({ containerSize = { width: 300 } }) => {  // Added default value
  // Default styles
  let padding = "p-4";
  let fontSize = "text-base";
  let gap = "gap-4";
  let margin = "m-4";
  let headingSize = "16px";
  let lineHeight = "leading-relaxed";
  let marginBottom = "mb-6";
  let textPadding = "p-4";
  
  let cardWidth = "w-[97%]";
  let cardHeight = "h-[90%]";
  let chartHeight = 300;
  let chartWidth = 100;
  
  // Dynamic font size and height for XAxis
  let xAxisFontSize = "12px";
  let xAxisHeight = 20;

  // Conditional styling based on container size width
  if (containerSize.width < 250) {
    padding = "p-1";
    fontSize = "text-xs";
    gap = "gap-2";
    margin = "m-2";
    headingSize = "5px";
    lineHeight = "1px";
    chartHeight = 200;
    cardWidth = "w-full";
    chartWidth = 100;
    marginBottom = "mb-0";
    textPadding = "p-0";
    xAxisFontSize = "4px";  // Adjust font size for small screens
    xAxisHeight = 16;       // Adjust height for small screens
  } else if (containerSize.width >= 250 && containerSize.width < 300) {
    padding = "p-1";
    fontSize = "text-sm";
    gap = "gap-3";
    margin = "m-2";
    marginBottom = "mb-2";
    headingSize = "8px";
    lineHeight = "10px";
    chartHeight = 250;
    chartWidth = 100;
    xAxisFontSize = "6px";  // Adjust font size for medium screens
    xAxisHeight = 16;        // Adjust height for medium screens
  } else if (containerSize.width >= 300) {
    padding = "p-2";
    fontSize = "text-lg";
    gap = "gap-4";
    margin = "m-4";
    marginBottom = "mb-6";
    headingSize = "24px";
    lineHeight = "20px";
    chartHeight = 100;
    chartWidth = 100;
    xAxisFontSize = "12px";  // Adjust font size for large screens
    xAxisHeight = 24;        // Adjust height for large screens
  }

  return (
    <Card
      className={`${padding} ${margin} ${cardWidth} ${cardHeight} bg-transparent border-none shadow-none`}
      style={{
        fontSize,
        marginBottom,
      }}
    >
      <CardHeader className={`${padding}`}>
        <CardTitle style={{ fontSize: headingSize, lineHeight: lineHeight }}>Bonds vs Equity</CardTitle>
      </CardHeader>
      <CardContent className={`${textPadding} w-[100%] h-[80%] p-0`}>
        <ChartContainer config={chartConfig} className="w-[100%] h-[100%]">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
            className="h-[50%]"
          >
            <CartesianGrid vertical={false} />
            <XAxis
              height={xAxisHeight} // Dynamically adjust height
              dataKey="month"
              tickLine={false}
              fontSize={xAxisFontSize} // Dynamically adjust font size
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)} // Shorten month names
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="fillBonds" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-bonds)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-bonds)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillEquity" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-equity)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-equity)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="equity"
              type="natural"
              fill="url(#fillEquity)"
              fillOpacity={0.4}
              stroke="var(--color-equity)"
              stackId="a"
            />
            <Area
              dataKey="bonds"
              type="natural"
              fill="url(#fillBonds)"
              fillOpacity={0.4}
              stroke="var(--color-bonds)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default AreaChartDemo;
