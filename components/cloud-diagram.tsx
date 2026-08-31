export function CloudDiagram() {
  const nodes = [
    { label: "User", x: 48, y: 80 },
    { label: "CloudFront", x: 148, y: 80 },
    { label: "Application", x: 258, y: 80 },
    { label: "AWS Services", x: 368, y: 80 },
    { label: "Storage", x: 368, y: 148 },
  ];

  return (
    <div className="overflow-x-auto">
      <svg
        viewBox="0 0 430 190"
        className="h-auto min-w-[320px] w-full"
        role="img"
        aria-label="Illustrative flow from user through CloudFront, application, AWS services, and storage"
      >
        <title>Illustrative cloud architecture</title>
        {nodes.slice(0, 3).map((node, index) => {
          const next = nodes[index + 1];
          return (
            <line
              key={`${node.label}-line`}
              x1={node.x + 42}
              y1={node.y}
              x2={next.x - 42}
              y2={next.y}
              className="stroke-border"
              strokeWidth="1.2"
            />
          );
        })}
        <line
          x1={368}
          y1={96}
          x2={368}
          y2={132}
          className="stroke-border"
          strokeWidth="1.2"
        />
        {nodes.map((node) => (
          <g key={node.label}>
            <rect
              x={node.x - 42}
              y={node.y - 18}
              width="84"
              height="36"
              rx="10"
              className="fill-surface-elevated stroke-border"
            />
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              className="fill-foreground"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
