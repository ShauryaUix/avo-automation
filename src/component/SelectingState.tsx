import React from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { POPOVER_CONFIG, type Property } from "./utils";

interface SelectingStateProps {
  properties: Property[];
  selectedProperty: Property | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onPropertySelect: (property: Property) => void;
  className?: string;
}

export const SelectingState: React.FC<SelectingStateProps> = ({
  properties,
  selectedProperty,
  isOpen,
  onOpenChange,
  onPropertySelect,
  className = "",
}) => (
  <div className={`flex items-center bg-[#F6F6FF] ${className}`}>
    <div className="flex items-center border-2 border-[#605BFF] rounded-full bg-white p-1 cursor-pointer">
      <div className="flex items-center gap-2 px-4">
        <div className="w-2 h-2 bg-[#605BFF] rounded-full"></div>
        <span className="text-[#605BFF] font-medium text-sm">
          {selectedProperty?.name}
        </span>
      </div>

      <Popover open={isOpen} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            role="combobox"
            aria-expanded={isOpen}
            className="bg-[#605BFF] hover:bg-[#605BFF]/80 cursor-pointer text-white rounded-full text-sm font-medium"
          >
            Select property
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className={`w-[${POPOVER_CONFIG.WIDTH}px] p-0`}
          side={POPOVER_CONFIG.SIDE}
          align={POPOVER_CONFIG.ALIGN}
        >
          <Command>
            <CommandInput placeholder="Search property..." />
            <CommandList>
              <CommandEmpty>No property found.</CommandEmpty>
              <CommandGroup>
                {properties.map((property) => (
                  <CommandItem
                    key={property.id}
                    value={property.name}
                    onSelect={() => onPropertySelect(property)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        selectedProperty?.id === property.id
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                    {property.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  </div>
);
