import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DropdownItem {
  label: string;
  value: string;
  preview?: string;
}

interface DropdownCategory {
  category: string;
  items: DropdownItem[];
}

interface DropDownDemoProps {
  trigger: React.ReactNode;
  options: DropdownCategory[];
  onSelect: (value: string) => void;
  align?: "start" | "center" | "end";
  className?: string;
}

const DropDownDemo: React.FC<DropDownDemoProps> = ({
  trigger,
  options,
  onSelect,
  align = "center",
  className = "",
}) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {trigger}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className={className}>
        {options.map((category, index) => (
          <React.Fragment key={category.category}>
            {index > 0 && <DropdownMenuSeparator />}
            <DropdownMenuLabel>{category.category}</DropdownMenuLabel>
            {category.items.map((item) => (
              <DropdownMenuItem
                key={item.value}
                onClick={() => onSelect(item.value)}
                className="cursor-pointer hover:bg-gray-100 flex items-center gap-2 p-2"
              >
                {item.preview && (
                  <div 
                    className="w-6 h-6 rounded border border-gray-200 flex-shrink-0"
                    style={
                      item.value.startsWith('bgcolor:') 
                        ? { backgroundColor: item.preview }
                        : item.value.startsWith('bgimage:') || item.value.startsWith('coverimage:')
                          ? { 
                              backgroundImage: `url(${item.preview})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center'
                            }
                          : item.value.startsWith('font:')
                            ? { 
                                backgroundImage: `url(${item.preview})`,
                                backgroundSize: 'contain',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat'
                              }
                            : {}
                    }
                  />
                )}
                <span className="ml-2">{item.label}</span>
              </DropdownMenuItem>
            ))}
          </React.Fragment>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DropDownDemo;