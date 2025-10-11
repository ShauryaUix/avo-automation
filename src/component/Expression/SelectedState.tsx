import React from "react";
import { Button } from "@/components/ui/button";
import { type Property } from "../utils";

interface SelectedStateProps {
  selectedProperty: Property;
  onEdit: () => void;
  className?: string;
}

export const SelectedState: React.FC<SelectedStateProps> = ({
  selectedProperty,
  onEdit,
  className = "",
}) => (
  <div className={`flex items-center ${className}`}>
    <Button
      onClick={onEdit}
      variant="ghost"
      className="flex items-center gap-2 bg-yellow-100 hover:bg-yellow-200 border border-yellow-300 rounded-full px-4 py-3 h-auto cursor-pointer"
    >
      <div className="w-2 h-2 bg-orange-500 rounded-sm"></div>
      <span className="text-orange-800 font-medium text-sm">
        {selectedProperty.name}
      </span>
    </Button>
  </div>
);
