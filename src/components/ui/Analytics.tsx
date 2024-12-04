import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const invoices = [
  {
    invoice: "Mod. Dur",
    paymentStatus: "21.6",
    paymentStatus1: "23",
  },
  {
    invoice: "Avg. Mat.",
    paymentStatus: "0.1",
    paymentStatus1: "0.7",
  },
  {
    invoice: "YTM",
    paymentStatus: "7.2",
    paymentStatus1: "10",
  },
  {
    invoice: "P/E",
    paymentStatus: "0.1",
    paymentStatus1: "0.8",
  },
];

const Analytics = ({ containerSize }: { containerSize: { width: number; height: number } }) => {
  // Dynamic styles based on container width
  let fontSize = "1px";
  let lineHeight = "leading-normal";
  let cellPadding = "py-2 px-3";
  let tableMargin = "m-4";
  let captionMargin = "mb-2";
  let tableShadow = "shadow-sm";
  let headerHeight = "h-[10px]"; // Default header height

  // Adjust styles based on container width
  if (containerSize.width < 250) {
    fontSize = "2px";
    lineHeight = "leading-tight";
    cellPadding = "py-0 px-0";
    captionMargin = "mb-0 mt-0";
    tableShadow = "shadow-none"; // Minimal shadow for small sizes
    headerHeight = "h-[2px]"; // Smaller header for small screens
  } else if (containerSize.width >= 250 && containerSize.width < 300) {
    fontSize = "5px";
    lineHeight = "leading-normal";
    cellPadding = "py-0 px-0";
    captionMargin = "mb-0 mt-0";
    tableShadow = "shadow-md"; // Moderate shadow
    headerHeight = "h-[5px]"; // Medium header height
  } else if (containerSize.width >= 300) {
    fontSize = "16px";
    lineHeight = "leading-relaxed";
    cellPadding = "py-1 px-3";
    captionMargin = "mb-4 mt-4";
    tableShadow = "shadow-lg"; // Prominent shadow
    headerHeight = "h-[10px]"; // Larger header for larger screens
  }

  return (
    <div className={`rounded-md p-2 w-[100%] h-[100%]`}>
      <Table
        className={`table-auto ${lineHeight}`}
        style={{ fontSize }} // Use fontSize instead of font
      >
        <TableHeader>
          <TableRow>
            <TableHead
              className={`w-[100px] ${cellPadding} ${headerHeight}`}
              style={{ fontSize }}
            >
              Equity
            </TableHead>
            <TableHead
              className={`${cellPadding} ${headerHeight}`}
              style={{ fontSize }}
            >
            </TableHead>
            <TableHead
              className={`w-[100px] ${cellPadding} ${headerHeight}`}
              style={{ fontSize }}
            >
              Bond
            </TableHead>
            <TableHead
              className={`${cellPadding} ${headerHeight}`}
              style={{ fontSize }}
            >
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.invoice}>
              <TableCell className={`font-medium ${cellPadding}`} style={{ fontSize }}>
                {invoice.invoice}
              </TableCell>
              <TableCell className={cellPadding} style={{ fontSize }}>
                {invoice.paymentStatus}
              </TableCell>
              <TableCell className={cellPadding} style={{ fontSize }}>
                {invoice.invoice}
              </TableCell>
              <TableCell className={cellPadding} style={{ fontSize }}>
                {invoice.paymentStatus1}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Analytics;
