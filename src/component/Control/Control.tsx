"use client";

import React from "react";
import { InputControl } from "./InputControl";
import { ButtonControl } from "./ButtonControl";
import { DropdownControl } from "./DropdownControl";

export type ControlVariant = "input" | "button" | "dropdown";

export interface ControlProps {
  variant: ControlVariant;
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onClick?: () => void;
  options?: Array<{ label: string; value: string }>;
  selectedOption?: string;
  onOptionSelect?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export const Control: React.FC<ControlProps> = ({
  variant,
  label,
  placeholder,
  value = "",
  onChange,
  onClick,
  options = [],
  selectedOption,
  onOptionSelect,
  className,
  disabled = false,
}) => {
  switch (variant) {
    case "input":
      return (
        <InputControl
          label={label}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={className}
          disabled={disabled}
        />
      );

    case "button":
      return (
        <ButtonControl
          label={label}
          onClick={onClick}
          className={className}
          disabled={disabled}
        />
      );

    case "dropdown":
      return (
        <DropdownControl
          label={label}
          placeholder={placeholder}
          options={options}
          selectedOption={selectedOption}
          onOptionSelect={onOptionSelect}
          className={className}
          disabled={disabled}
        />
      );

    default:
      return null;
  }
};
