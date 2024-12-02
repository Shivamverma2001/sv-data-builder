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
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: "$250.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: "$450.00",
    paymentMethod: "Credit Card",
  },
];

const TableDemo = ({ containerSize }: { containerSize: { width: number; height: number } }) => {
  console.log("containerSize", containerSize);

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
    cellPadding = "py-1 px-4";
    captionMargin = "mb-4 mt-4";
    tableShadow = "shadow-lg"; // Prominent shadow
    headerHeight = "h-[10px]"; // Larger header for larger screens
  }

  return (
    <div className={`rounded-md w-full h-full`}>
      <Table
        className={`table-auto ${lineHeight}`}
        style={{ fontSize }} // Use fontSize instead of font
      >
        <TableCaption className={`${captionMargin} text-gray-700`} style={{ fontSize }}>
          A list of your recent invoices.
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead
              className={`w-[100px] ${cellPadding} ${headerHeight}`}
              style={{ fontSize }}
            >
              Invoice
            </TableHead>
            <TableHead
              className={`${cellPadding} ${headerHeight}`}
              style={{ fontSize }}
            >
              Status
            </TableHead>
            <TableHead
              className={`${cellPadding} ${headerHeight}`}
              style={{ fontSize }}
            >
              Method
            </TableHead>
            <TableHead
              className={`text-right ${cellPadding} ${headerHeight}`}
              style={{ fontSize }}
            >
              Amount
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
                {invoice.paymentMethod}
              </TableCell>
              <TableCell className={`text-right ${cellPadding}`} style={{ fontSize }}>
                {invoice.totalAmount}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3} className={cellPadding} style={{ fontSize }}>
              Total
            </TableCell>
            <TableCell className={`text-right ${cellPadding}`} style={{ fontSize }}>
              $2,500.00
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export default TableDemo;
