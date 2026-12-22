import { useId } from 'react';
import type { ArchitectureEdge, ArchitectureNode } from '../data/portfolio';

interface ArchitectureDiagramProps {
  caption: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  mode: 'compact' | 'interactive';
  selectedNodeId?: string;
  onSelectNode?: (nodeId: string) => void;
}

function computeEdgePath(
  edge: ArchitectureEdge,
  nodeMap: Map<string, ArchitectureNode>,
  viewBoxHeight: number
): { d: string; labelX: number; labelY: number } | null {
  const from = nodeMap.get(edge.from);
  const to = nodeMap.get(edge.to);
  if (!from || !to) return null;

  if (edge.loop === 'bottom') {
    const startX = from.x + from.w / 2;
    const startY = from.y + from.h;
    const endX = to.x + to.w / 2;
    const endY = to.y + to.h;
    const dropY = Math.min(viewBoxHeight - 16, Math.max(startY, endY) + 40);
    return {
      d: `M ${startX} ${startY} L ${startX} ${dropY} L ${endX} ${dropY} L ${endX} ${endY + 3}`,
      labelX: (startX + endX) / 2,
      labelY: dropY - 6,
    };
  }

  const fromCx = from.x + from.w / 2;
  const fromCy = from.y + from.h / 2;
  const toCx = to.x + to.w / 2;
  const toCy = to.y + to.h / 2;

  // Same-column vertical edge
  if (Math.abs(fromCx - toCx) < 24) {
    const goingDown = toCy > fromCy;
    const startY = goingDown ? from.y + from.h : from.y;
    const endY = goingDown ? to.y - 2 : to.y + to.h + 2;
    return {
      d: `M ${fromCx} ${startY} L ${toCx} ${endY}`,
      labelX: fromCx + 10,
      labelY: (startY + endY) / 2,
    };
  }

  const goingRight = toCx >= fromCx;
  const startX = goingRight ? from.x + from.w : from.x;
  const endX = goingRight ? to.x - 2 : to.x + to.w + 2;
  const midX = (startX + endX) / 2;

  return {
    d: `M ${startX} ${fromCy} C ${midX} ${fromCy}, ${midX} ${toCy}, ${endX} ${toCy}`,
    labelX: midX,
    labelY: (fromCy + toCy) / 2 - 7,
  };
}

export function ArchitectureDiagram({
  caption,
  viewBoxWidth,
  viewBoxHeight,
  nodes,
  edges,
  mode,
  selectedNodeId,
  onSelectNode,
}: ArchitectureDiagramProps) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `arrow-${uid}`;
  const arrowActiveId = `arrow-active-${uid}`;
  const gridId = `grid-${uid}`;

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const activeNode = mode === 'interactive' && selectedNodeId ? nodeMap.get(selectedNodeId) : undefined;

  return (
    <div className="w-full">
      <div
        className={`relative w-full overflow-hidden rounded-lg border border-[#1F2833] bg-[#0B0E13] ${
          mode === 'compact' ? 'p-2' : 'p-3 sm:p-4'
        }`}
      >
        <svg
          viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
          className="block h-auto w-full select-none"
          role={mode === 'interactive' ? 'group' : 'img'}
          aria-label={caption}
        >
          <defs>
            <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" fill="#1F2833" />
            </pattern>
            <marker
              id={arrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#475569" />
            </marker>
            <marker
              id={arrowActiveId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#22D3EE" />
            </marker>
          </defs>

          <rect x="0" y="0" width={viewBoxWidth} height={viewBoxHeight} fill={`url(#${gridId})`} />

          {/* Edges */}
          {edges.map((edge, idx) => {
            const geom = computeEdgePath(edge, nodeMap, viewBoxHeight);
            if (!geom) return null;
            const isActive =
              mode === 'interactive' &&
              selectedNodeId !== undefined &&
              (edge.from === selectedNodeId || edge.to === selectedNodeId);

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <path
                  d={geom.d}
                  fill="none"
                  stroke={isActive ? '#22D3EE' : '#334155'}
                  strokeWidth={isActive ? 1.8 : 1.3}
                  strokeDasharray={edge.dashed ? '4 4' : undefined}
                  markerEnd={`url(#${isActive ? arrowActiveId : arrowId})`}
                  className="transition-[stroke,stroke-width] duration-150"
                />
                {mode === 'interactive' && edge.label && (
                  <text
                    x={geom.labelX}
                    y={geom.labelY}
                    textAnchor="middle"
                    className="font-mono text-[10px]"
                    fill={isActive ? '#67E8F9' : '#8E9BAD'}
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const isSelected = mode === 'interactive' && selectedNodeId === node.id;
            const isConnected =
              mode === 'interactive' &&
              selectedNodeId !== undefined &&
              edges.some(
                (e) =>
                  (e.from === selectedNodeId && e.to === node.id) ||
                  (e.to === selectedNodeId && e.from === node.id)
              );

            const strokeColor = isSelected
              ? '#22D3EE'
              : isConnected
                ? '#38BDF8'
                : node.accent
                  ? '#1E4E5F'
                  : '#263140';
            const fillColor = isSelected
              ? '#112530'
              : node.accent
                ? '#0E1921'
                : '#121820';

            if (mode === 'interactive') {
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.label}: ${node.sublabel}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectNode?.(node.id)}
                  onMouseEnter={() => onSelectNode?.(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectNode?.(node.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx="8"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 1.8 : 1.2}
                    className="transition-[fill,stroke] duration-150"
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + node.h / 2 - 4}
                    textAnchor="middle"
                    fill={isSelected ? '#F8FAFC' : '#E2E8F0'}
                    className="font-display text-[11.5px] font-semibold"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + node.h / 2 + 13}
                    textAnchor="middle"
                    fill={isSelected ? '#67E8F9' : '#8E9BAD'}
                    className="font-mono text-[9.5px]"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            }

            return (
              <g key={node.id}>
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="8"
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth="1.2"
                />
                <text
                  x={node.x + node.w / 2}
                  y={node.y + node.h / 2 - 4}
                  textAnchor="middle"
                  fill="#E2E8F0"
                  className="font-display text-[11.5px] font-semibold"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + node.w / 2}
                  y={node.y + node.h / 2 + 13}
                  textAnchor="middle"
                  fill={node.accent ? '#67E8F9' : '#8E9BAD'}
                  className="font-mono text-[9.5px]"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Node Inspector Caption */}
      {mode === 'interactive' && (
        <div className="mt-3 rounded-lg border border-[#1F2833] bg-[#10141A] px-4 py-3">
          {activeNode ? (
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[#22D3EE]">{activeNode.label}</span>
                <span className="text-[#475569]" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-[#8E9BAD]">{activeNode.layer}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#CBD5E1]">{activeNode.description}</p>
            </div>
          ) : (
            <p className="text-xs text-[#8E9BAD]">
              Select or hover any component node above to inspect its architectural role.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
