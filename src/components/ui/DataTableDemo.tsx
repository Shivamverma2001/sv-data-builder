"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type Bond = {
  id: string;
  bondName: string;
  yieldRate: number;
  status: "active" | "inactive" | "matured";
  issuer: string;
};

const data: Bond[] = [
  {
    id: "b1",
    bondName: "Corporate Bond A",
    yieldRate: 5.2,
    status: "active",
    issuer: "Company X",
  },
  {
    id: "b2",
    bondName: "Treasury Bond B",
    yieldRate: 3.8,
    status: "matured",
    issuer: "Government Y",
  },
  {
    id: "b3",
    bondName: "Municipal Bond C",
    yieldRate: 4.1,
    status: "active",
    issuer: "City Z",
  },
  {
    id: "b4",
    bondName: "Savings Bond D",
    yieldRate: 2.5,
    status: "inactive",
    issuer: "Bank W",
  },
  {
    id: "b5",
    bondName: "Convertible Bond E",
    yieldRate: 6.0,
    status: "active",
    issuer: "Company Q",
  },
];

export const columns: ColumnDef<Bond>[] = [
  {
    accessorKey: "bondName",
    header: "Bond Name",
    cell: ({ row }) => <div className="capitalize">{row.getValue("bondName")}</div>,
  },
  {
    accessorKey: "yieldRate",
    header: "Yield Rate (%)",
    cell: ({ row }) => <div>{(row.getValue("yieldRate") as number).toFixed(2)}%</div>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>,
  },
  {
    accessorKey: "issuer",
    header: "Issuer",
    cell: ({ row }) => <div>{row.getValue("issuer")}</div>,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const bond = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-0 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(bond.id)}
            >
              Copy Bond ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View Details</DropdownMenuItem>
            <DropdownMenuItem>Edit Bond</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

type DataTableProps = {
  containerSize: { width: number; height: number };
};

const DataTableDemo: React.FC<DataTableProps> = ({ containerSize }) => {
  const { width, height } = containerSize;

  // Responsive styling logic
  let padding = "p-4";
  let fontSize = "text-base";
  let gap = "gap-4";
  let margin = "m-4";
  let headingSize = "16px";
  let lineHeight = "leading-relaxed";
  let tableWidth = "w-[50%]";
  let marginBottom = "mb-6";
  let textPadding = "p-4";
  let rowHeight = 'h-9';

  if (containerSize.width < 250) {
    padding = "p-0";
    fontSize = "2px";
    gap = "gap-2";
    margin = "m-2";
    headingSize = "5px";
    lineHeight = "1px";
    tableWidth = "w-full";
    textPadding = "p-0";
    marginBottom = "mb-0";
    rowHeight = "h-2";
  } else if (containerSize.width >= 250 && containerSize.width < 300) {
    padding = "p-0";
    fontSize = "4px";
    gap = "gap-3";
    margin = "m-2";
    marginBottom = "mb-2";
    headingSize = "8px";
    lineHeight = "0px";
    tableWidth = "w-[75%]";
    textPadding = "p-1";
    rowHeight = "h-3";
  } else if (containerSize.width >= 300) {
    padding = "p-1";
    fontSize = "14px";
    gap = "gap-4";
    margin = "m-4";
    marginBottom = "mb-6";
    headingSize = "24px";
    lineHeight = "20px";
    textPadding = "p-2 mt-2";
    tableWidth = "w-[50%]";
    rowHeight = "h-9";
  }

  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className={`w-full h-full ${padding}`} style={{ fontSize: fontSize }}>
      <div className={`flex items-center ${gap} ${padding}`}>
        <Input 
          placeholder="Filter bonds..."
          value={(table.getColumn("bondName")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("bondName")?.setFilterValue(event.target.value)
          }
          className={`max-w-sm ${rowHeight}`} style={{lineHeight: lineHeight, fontSize: fontSize}}
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className={`ml-auto p-0 ${rowHeight} bg-transparent`} style={{lineHeight: lineHeight, fontSize: fontSize}}>
              Columns <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  className="capitalize"
                  checked={column.getIsVisible()}
                  onCheckedChange={(value) =>
                    column.toggleVisibility(!!value)
                  }
                >
                  {column.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className={`rounded-md border w-full ${padding}`} style={{ fontSize: fontSize }}>
        <Table style={{ fontSize: fontSize }} className="h-[80%]">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="p-0 hiii">
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className={`${rowHeight}`} style={{lineHeight: lineHeight, fontSize: fontSize}}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : ""}
                  className={`${rowHeight}`}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} style={{lineHeight: lineHeight}} className={`${rowHeight} ${textPadding}`}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length}>No data found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default DataTableDemo;
