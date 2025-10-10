
export const EXPRESSION_STATES = {
  INITIAL: "initial",
  SELECTING: "selecting", 
  SELECTED: "selected",
} as const;

export type ExpressionState = typeof EXPRESSION_STATES[keyof typeof EXPRESSION_STATES];

export interface Property {
  id: string;
  name: string;
  type: string;
}

export const MOCK_PROPERTIES: Property[] = [
  { id: "1", name: "SAP_OrderID", type: "string" },
  { id: "2", name: "CustomerID", type: "string" },
  { id: "3", name: "OrderDate", type: "date" },
  { id: "4", name: "Amount", type: "number" },
  { id: "5", name: "Status", type: "string" },
];

export const COLORS = {
  PRIMARY: "#605BFF",
  PRIMARY_LIGHT: "#F6F6FF",
  SUCCESS: "#10B981",
  WARNING: "#F59E0B",
  ERROR: "#EF4444",
} as const;

export const POPOVER_CONFIG = {
  WIDTH: 200,
  SIDE: "right" as const,
  ALIGN: "start" as const,
} as const;
