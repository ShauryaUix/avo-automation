import React from "react";

const steps = [
    {
      key: "1-7",
      name: "@Generic",
      action: "startLoop",
      parentID: "68e64d0c729fb1e8f27f220a",
    },
    {
      key: "1-8",
      name: "Search",
      action: "setText",
      parentID: "68e64d0c729fb1e8f27f220a",
    },
    {
      key: "1-9",
      name: "@Generic",
      action: "endLoop",
      parentID: "68e64d0c729fb1e8f27f220a",
    },
  ];
  

const buildTree = (steps) => {
    const stack = [];
    const tree = [];
  
    for (const step of steps) {
      if (step.action === "startLoop" || step.action === "if") {
        const node = { ...step, children: [] };
        if (stack.length) stack[stack.length - 1].children.push(node);
        else tree.push(node);
        stack.push(node);
      } else if (step.action === "endLoop" || step.action === "endIf") {
        stack.pop();
      } else {
        const node = { ...step };
        if (stack.length) stack[stack.length - 1].children.push(node);
        else tree.push(node);
      }
    }
  
    return tree;
  }


const StepNode = ({ node, level = 0 }) => {
  const paddingLeft = `${level * 24}px`; // indentation per level

  const getLabel = () => {
    switch (node.action) {
      case "startLoop":
        return "Start Loop";
      case "endLoop":
        return "End Loop";
      case "if":
        return "If Condition";
      case "endIf":
        return "End If";
      case "setText":
        return `Set Text on ${node.name || ""}`;
      default:
        return node.name || node.action;
    }
  };

  return (
    <div>
      <div
        className={`border-l-2 border-gray-300 pl-3 py-1 ml-2 my-1 rounded-md bg-white hover:bg-gray-50 transition`}
        style={{ paddingLeft }}
      >
        <div className="text-sm text-gray-800 font-medium">{getLabel()}</div>
      </div>

      {node.children?.length > 0 && (
        <div className="ml-4 border-l border-dashed border-gray-200">
          {node.children.map((child, i) => (
            <StepNode key={i} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const FlowRenderer = ({ data }) => {
  const tree = buildTree(data);
  return (
    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
      {tree.map((node, i) => (
        <StepNode key={i} node={node} />
      ))}
    </div>
  );
};



export default function App() {
  return (
    <div className="p-10">
      <h2 className="text-xl font-semibold mb-4">Flow Visualizer</h2>
      <FlowRenderer data={steps} />
    </div>
  );
}
