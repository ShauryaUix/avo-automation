import React from "react";

const data = [
    {
      key: "1-7",
      name: "@Generic",
      action: "startLoop",
      id: "loop-start",
      parentID: "root"
    },
    {
      key: "1-8",
      name: "Search",
      action: "setText",
      id: "search-action",
      parentID: "loop-start"
    },
    {
      key: "1-9",
      name: "@Generic",
      action: "endLoop",
      id: "loop-end",
      parentID: "root"
    }
  ];
  

const buildTree = (nodes) => {
    const map = {};
    const roots = [];
  
    nodes.forEach(node => {
      map[node.id] = { ...node, children: [] };
    });
  
    nodes.forEach(node => {
      if (node.parentID && map[node.parentID]) {
        map[node.parentID].children.push(map[node.id]);
      } else {
        roots.push(map[node.id]);
      }
    });
  
    return roots;
  };


  const componentsMap = {
    startLoop: LoopStartBlock,
    endLoop: LoopEndBlock,
    setText: SetTextBlock,
    click: ClickBlock,
    ifCondition: IfBlock,
    default: DefaultBlock,
  };
  
  const RenderNode = ({ node }) => {
    const Component = componentsMap[node.action] || DefaultBlock;
  
    return (
      <div className="ml-4 my-2 border-l pl-4">
        <Component node={node} />
  
        {node.children && node.children.length > 0 && (
          <div className="ml-6">
            {node.children.map((child) => (
              <RenderNode key={child.id} node={child} />
            ))}
          </div>
        )}
      </div>
    );
  };
  

  const FlowRenderer = ({ data }) => {
    const tree = React.useMemo(() => buildTree(data), [data]);
  
    return (
      <div>
        {tree.map((node) => (
          <RenderNode key={node.id} node={node} />
        ))}
      </div>
    );
  };

  
  const LoopStartBlock = ({ node }) => (
  <div className="p-2 bg-yellow-100 rounded-md shadow-sm">
    🔁 Start Loop – {node.name}
  </div>
);

const SetTextBlock = ({ node }) => (
  <div className="p-2 bg-blue-100 rounded-md shadow-sm">
    ✏️ Set Text on {node.name}
  </div>
);

const LoopEndBlock = ({ node }) => (
  <div className="p-2 bg-yellow-100 rounded-md shadow-sm">
    🔁 End Loop
  </div>
);

const DefaultBlock = ({ node }) => (
  <div className="p-2 bg-gray-100 rounded-md shadow-sm">
    ⚙️ {node.action} – {node.name}
  </div>
);


export default function App() {
    return (
      <div className="p-4">
        <h2 className="text-lg font-bold mb-2">Automation Flow</h2>
        <FlowRenderer data={data} />
      </div>
    );
  }
  