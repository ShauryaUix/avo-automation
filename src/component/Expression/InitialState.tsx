import React from "react";
import { Button } from "@/components/ui/button";

interface InitialStateProps {
  onAddCondition: () => void;
  className?: string;
}

export const InitialState: React.FC<InitialStateProps> = ({
  onAddCondition,
  className = "",
}) => (
  <div className={`flex items-start justify-start h-full ${className}`}>
    <Button
      onClick={onAddCondition}
      variant="outline"
      className="border-dashed border-purple-500 bg-white hover:bg-purple-50 text-purple-700 hover:text-purple-800 rounded-full px-6 py-3 text-sm font-medium"
    >
      Add condition...
    </Button>
  </div>
);
