import * as React from "react";
import { Label, Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

// Updated chart data with blue-themed colors
const chartData = [
  { browser: "Debt", visitors: 275, fill: "#458cbf" }, // Light Blue
  { browser: "Equity", visitors: 200, fill: "#3d68cc" }, // Dark Blue
];

// Updated chart configuration for blue theme
const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  debt: {
    label: "Debt",
    color: "#458cbf",
  },
  equity: {
    label: "Equity",
    color: "#3d68cc",
  },
} satisfies ChartConfig;

const PieChartDemo = ({ containerSize }: { containerSize: { width: number; height: number } }) => {
  const totalVisitors = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.visitors, 0);
  }, []);

  // Dynamic styles based on container width
  let padding = "p-4";
  let margin = "m-4";
  let fontSize = "16px";
  let innerRadius = 60;
  let outerRadius = 100;
  let gap = "gap-4";
  let headingSize = "24px"; // Default size for heading
  let spaceY = "space-y-1.5";
  let tSpanDis = 5;

  // Apply style adjustments based on container size
  if (containerSize.width < 250) {
    padding = "p-1";
    margin = "m-0";
    fontSize = "4px";
    innerRadius = 8;
    outerRadius = 12;
    gap = "gap-0";
    headingSize = "6px"; // Adjusted to pixel value
    spaceY = "space-y-0";
    tSpanDis = 5;
  } else if (containerSize.width >= 250 && containerSize.width < 300) {
    padding = "p-2";
    margin = "m-0";
    fontSize = "8px";
    innerRadius = 20;
    outerRadius = 25;
    gap = "gap-1";
    headingSize = "14px"; // Adjusted to pixel value
    spaceY = "space-y-0.5";
    tSpanDis = 10;
  } else if (containerSize.width >= 300) {
    padding = "p-4";
    margin = "m-4";
    fontSize = "16px";
    innerRadius = 60;
    outerRadius = 80;
    gap = "gap-4";
    headingSize = "24px"; // Adjusted to pixel value
    spaceY = "space-y-1.5";
    tSpanDis = 24;
  }

  // Ensure the PieChart container has defined height
  const chartContainerHeight = containerSize.height ? `${containerSize.height / 3.5}px` : "250px";
  const chartContainerWidth = containerSize.width ? `${containerSize.width / 5}px` : "250px";

  return (
    <Card className="flex flex-col border-0 shadow-none">
      <CardHeader className={`items-center pb-0 ${spaceY} ${gap} ${padding}`}>
        {/* Apply headingSize directly as inline style */}
        <CardTitle style={{ fontSize: headingSize }}>Assets</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-0 p-1">
        <ChartContainer
          config={chartConfig}
          style={{ height: chartContainerHeight, width: chartContainerWidth }}
        >
          <PieChart>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey="visitors"
              nameKey="browser"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground font-bold"
                          style={{ fontSize }}
                        >
                          {totalVisitors.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + tSpanDis}
                          className="fill-muted-foreground"
                          style={{ fontSize }}
                        >
                          Visitors
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default PieChartDemo;
