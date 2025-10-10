import React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export interface InputControlProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export const InputControl: React.FC<InputControlProps> = ({
  label,
  placeholder,
  value = "",
  onChange,
  className,
  disabled = false,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  const baseClasses = cn(
    "inline-flex items-center px-1.5 py-1.5 bg-gray-100 rounded-sm border border-gray-200 transition-colors",
    "hover:bg-gray-50 focus-within:ring-1 focus-within:ring-gray-500",
    disabled && "opacity-50 cursor-not-allowed",
    className
  );

  return (
    <div className={baseClasses}>
      <div className="flex items-center gap-1">
        <div className="flex items-center justify-center">
          <Image
            src="/control_textFiled.svg"
            alt="Text field icon"
            width={16}
            height={16}
            className="text-gray-500"
          />
        </div>
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 bg-transparent border-none outline-none text-gray-700 text-sm font-semibold placeholder-gray-400 min-w-0"
        />
      </div>
    </div>
  );
};
