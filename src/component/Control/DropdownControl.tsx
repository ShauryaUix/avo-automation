import React, { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export interface DropdownControlProps {
  label: string;
  placeholder?: string;
  options?: Array<{ label: string; value: string }>;
  selectedOption?: string;
  onOptionSelect?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export const DropdownControl: React.FC<DropdownControlProps> = ({
  label,
  placeholder,
  options = [],
  selectedOption,
  onOptionSelect,
  className,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOptionSelect = (optionValue: string) => {
    onOptionSelect?.(optionValue);
    setIsOpen(false);
  };

  const baseClasses = cn(
    "inline-flex items-center px-1.5 py-1.5 bg-gray-100 rounded-sm border border-gray-200 transition-colors",
    "hover:bg-gray-50 focus-within:ring-1 focus-within:ring-gray-500",
    disabled && "opacity-50 cursor-not-allowed",
    className
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={baseClasses}
      >
        <div className="flex items-center gap-1">
          <div className="flex items-center justify-center">
            <Image
              src="/control_dropdown.svg"
              alt="Dropdown icon"
              width={16}
              height={16}
              className="text-gray-500"
            />
          </div>
          <span className="flex-1 text-gray-700 text-sm font-semibold min-w-0">
            {selectedOption
              ? options.find((opt) => opt.value === selectedOption)?.label ||
                selectedOption
              : placeholder || "Select value..."}
          </span>
        </div>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleOptionSelect(option.value)}
              className="w-full px-1.5 py-1.5 text-left text-gray-700 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
