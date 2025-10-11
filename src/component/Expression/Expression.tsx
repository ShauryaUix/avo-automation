"use client";

import React, { useState } from "react";
import {
  EXPRESSION_STATES,
  MOCK_PROPERTIES,
  type ExpressionState,
  type Property,
} from "../utils";
import { InitialState } from "./InitialState";
import { SelectingState } from "../SelectingState";
import { SelectedState } from "./SelectedState";

export default function Expression() {
  const [state, setState] = useState<ExpressionState>(
    EXPRESSION_STATES.INITIAL
  );
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null
  );
  const [open, setOpen] = useState(false);

  const handleAddCondition = () => {
    setState(EXPRESSION_STATES.SELECTING);
  };

  const handlePropertySelect = (property: Property) => {
    setSelectedProperty(property);
    setState(EXPRESSION_STATES.SELECTED);
    setOpen(false);
  };

  const renderStateComponent = () => {
    switch (state) {
      case EXPRESSION_STATES.INITIAL:
        return <InitialState onAddCondition={handleAddCondition} />;

      case EXPRESSION_STATES.SELECTING:
        return (
          <SelectingState
            properties={MOCK_PROPERTIES}
            selectedProperty={selectedProperty}
            isOpen={open}
            onOpenChange={setOpen}
            onPropertySelect={handlePropertySelect}
          />
        );

      case EXPRESSION_STATES.SELECTED:
        return selectedProperty ? (
          <SelectedState
            selectedProperty={selectedProperty}
            onEdit={() => setState(EXPRESSION_STATES.SELECTING)}
          />
        ) : null;

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-2xl">
      <div className="p-4">{renderStateComponent()}</div>
    </div>
  );
}
