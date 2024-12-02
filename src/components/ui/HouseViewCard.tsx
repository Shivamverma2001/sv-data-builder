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

// Example chart data
const chartData = [
  { browser: "debt", visitors: 275, fill: "var(--color-debt)" },
  { browser: "equity", visitors: 200, fill: "var(--color-equity)" },
];

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  debt: {
    label: "debt",
    color: "hsl(var(--chart-1))",
  },
  equity: {
    label: "equity",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

const HouseViewCard = ({ containerSize }: { containerSize: { width: number; height: number } }) => {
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
  let subHeadingSize = "18px";
  let headingSize = "24px"; // Default size for heading
  let spaceY = "space-y-1.5";
  let tSpanDis = 5;
  let chartContainerHeight = "160px";
  let chartContainerWidth = "300px";

  // Apply style adjustments based on container size
  if (containerSize.width < 250) {
    padding = "p-1";
    margin = "m-0";
    fontSize = "4px";
    innerRadius = 1;
    outerRadius = 4;
    gap = "gap-0";
    subHeadingSize = "0.5px";
    headingSize = "3px"; // Adjusted to pixel value
    spaceY = "space-y-0";
    tSpanDis = 5;
    chartContainerHeight = "9px";
    chartContainerWidth = "10px";
  } else if (containerSize.width >= 250 && containerSize.width < 300) {
    padding = "p-2";
    margin = "m-0";
    fontSize = "8px";
    innerRadius = 4;
    outerRadius = 8;
    gap = "gap-1";
    subHeadingSize = "4px";
    headingSize = "10px"; // Adjusted to pixel value
    spaceY = "space-y-0.5";
    tSpanDis = 10;
    chartContainerHeight = "15px";
    chartContainerWidth = "20px";
  } else if (containerSize.width >= 300) {
    padding = "p-4";
    margin = "m-4";
    fontSize = "16px";
    innerRadius = 20;
    outerRadius = 40;
    gap = "gap-4";
    subHeadingSize = "14px"
    headingSize = "30px"; // Adjusted to pixel value
    spaceY = "space-y-1.5";
    tSpanDis = 24;
    chartContainerHeight = "100px";
    chartContainerWidth = "140px";
  }

  return (
    <Card className="flex flex-col border-0 shadow-none">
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
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardHeader className={`items-center p-0`}>
        {/* Apply headingSize directly as inline style */}
        <CardTitle style={{ fontSize: headingSize }}>4.4</CardTitle>
        <CardTitle style={{ fontSize: subHeadingSize }}>Assets</CardTitle>
      </CardHeader>
    </Card>
  );
};

export default HouseViewCard;
