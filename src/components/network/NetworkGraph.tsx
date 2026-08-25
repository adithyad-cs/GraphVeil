import React, { useEffect, useRef, useState, useCallback } from 'react';
import cytoscape, { Core } from 'cytoscape';
import fcose from 'cytoscape-fcose';
import cola from 'cytoscape-cola';
import { ZoomIn, ZoomOut, Maximize2, RotateCcw, Filter, Eye } from 'lucide-react';
import { CytoscapeElement, GraphNodeData, InspectorEntityData } from '../../types/graph';
import { NodeInspector } from './NodeInspector';

// Register cytoscape extensions safely
try {
  cytoscape.use(fcose);
} catch {
  // already registered or fallback
}
try {
  cytoscape.use(cola);
} catch {
  // already registered
}

interface NetworkGraphProps {
  elements: CytoscapeElement[];
  onSelectNode?: (nodeData: GraphNodeData) => void;
  selectedNodeId?: string;
  height?: string;
  showInspectorDrawer?: boolean;
}

type LayoutName = 'fcose' | 'cola' | 'concentric' | 'breadthfirst';
type FilterType = 'ALL' | 'COMPANY' | 'DIRECTOR' | 'ADDRESS';

export const NetworkGraph: React.FC<NetworkGraphProps> = ({
  elements,
  onSelectNode,
  selectedNodeId,
  height = '100%',
  showInspectorDrawer = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<Core | null>(null);
  const [selectedEntity, setSelectedEntity] = useState<InspectorEntityData | null>(null);
  const [layoutName, setLayoutName] = useState<LayoutName>('fcose');
  const [filterType, setFilterType] = useState<FilterType>('ALL');



  // Initialize and update Cytoscape
  useEffect(() => {
    if (!containerRef.current) return;

    // Filter elements based on active filter
    const filteredElements = elements.filter((el) => {
      if (filterType === 'ALL') return true;
      if (el.group === 'edges') return true; // keep edges connected where possible
      return el.data.type === filterType;
    });

    const cy = cytoscape({
      container: containerRef.current,
      elements: filteredElements,
      boxSelectionEnabled: false,
      autounselectify: false,
      style: [
        // Base Nodes
        {
          selector: 'node',
          style: {
            'label': 'data(label)',
            'color': '#F8FAFC',
            'font-family': 'Inter, sans-serif',
            'font-size': '11px',
            'font-weight': 600,
            'text-valign': 'bottom',
            'text-margin-y': 6,
            'text-background-opacity': 0.85,
            'text-background-color': '#07090E',
            'text-background-padding': '3px',
            'text-background-shape': 'roundrectangle',
            'border-width': 2,
          },
        },
        // Company Nodes
        {
          selector: 'node[type = "COMPANY"]',
          style: {
            'shape': 'ellipse',
            'width': 44,
            'height': 44,
            'background-color': '#0284C7',
            'border-color': '#38BDF8',
            'border-width': 2,
          },
        },
        {
          selector: 'node.status-dissolved',
          style: {
            'background-color': '#475569',
            'border-color': '#EF4444',
            'border-style': 'dashed',
          },
        },
        {
          selector: 'node.has-dormancy',
          style: {
            'border-width': 3,
            'border-color': '#F59E0B',
          },
        },
        {
          selector: 'node.cluster-high-risk',
          style: {
            'border-color': '#EF4444',
            'border-width': 3,
          },
        },
        // Director Nodes
        {
          selector: 'node[type = "DIRECTOR"]',
          style: {
            'shape': 'diamond',
            'width': 38,
            'height': 38,
            'background-color': '#7E22CE',
            'border-color': '#C084FC',
          },
        },
        {
          selector: 'node.nominee-suspect',
          style: {
            'border-color': '#EF4444',
            'border-style': 'dashed',
            'border-width': 3,
          },
        },
        // Address Nodes
        {
          selector: 'node[type = "ADDRESS"]',
          style: {
            'shape': 'round-rectangle',
            'width': 40,
            'height': 32,
            'background-color': '#D97706',
            'border-color': '#FCD34D',
          },
        },
        {
          selector: 'node.virtual-office-suspect',
          style: {
            'border-color': '#EF4444',
            'border-width': 3,
          },
        },
        // Edges
        {
          selector: 'edge',
          style: {
            'width': 1.8,
            'line-color': '#334155',
            'curve-style': 'bezier',
            'arrow-scale': 1.1,
            'font-size': '9px',
            'font-family': 'JetBrains Mono, monospace',
            'color': '#94A3B8',
            'text-background-opacity': 0.8,
            'text-background-color': '#0B0F17',
            'text-background-padding': '2px',
          },
        },
        {
          selector: 'edge[type = "DIRECTED_BY"]',
          style: {
            'line-color': '#818CF8',
            'line-style': 'solid',
            'target-arrow-shape': 'triangle',
            'target-arrow-color': '#818CF8',
          },
        },
        {
          selector: 'edge[type = "REGISTERED_AT"]',
          style: {
            'line-color': '#F59E0B',
            'line-style': 'dotted',
            'target-arrow-shape': 'none',
          },
        },
        {
          selector: 'edge[type = "TRANSACTED_WITH"]',
          style: {
            'width': 2.8,
            'line-color': '#10B981',
            'target-arrow-shape': 'triangle',
            'target-arrow-color': '#10B981',
            'label': 'data(label)',
          },
        },
        {
          selector: 'edge.round-trip-edge',
          style: {
            'width': 3.5,
            'line-color': '#EF4444',
            'target-arrow-color': '#EF4444',
            'line-style': 'solid',
          },
        },
        // Selected States
        {
          selector: ':selected',
          style: {
            'border-color': '#38BDF8',
            'border-width': 4,
          },
        },
      ],
      layout: {
        name: layoutName === 'fcose' ? 'cose' : layoutName,
        animate: true,
        animationDuration: 500,
        padding: 40,
      } as cytoscape.LayoutOptions,
    });

    // Node click handler
    cy.on('tap', 'node', (evt) => {
      const node = evt.target;
      const nodeData = node.data();
      setSelectedEntity({ ...nodeData, entityType: 'NODE' });
      if (onSelectNode) onSelectNode(nodeData);

      // Highlight neighborhood
      cy.elements().removeClass('highlighted faded');
      const neighborhood = node.neighborhood().add(node);
      neighborhood.addClass('highlighted');
      cy.elements().not(neighborhood).addClass('faded');
    });

    // Edge click handler
    cy.on('tap', 'edge', (evt) => {
      const edge = evt.target;
      const edgeData = edge.data();
      setSelectedEntity({ ...edgeData, entityType: 'EDGE' });
    });

    // Canvas click (deselect)
    cy.on('tap', (evt) => {
      if (evt.target === cy) {
        setSelectedEntity(null);
        cy.elements().removeClass('highlighted faded');
      }
    });

    cyRef.current = cy;

    return () => {
      cy.destroy();
    };
  }, [elements, layoutName, filterType, onSelectNode]);

  // Sync selectedNodeId prop
  useEffect(() => {
    if (cyRef.current && selectedNodeId) {
      const node = cyRef.current.$id(selectedNodeId);
      if (node.length > 0) {
        cyRef.current.nodes().unselect();
        node.select();
        cyRef.current.animate({
          center: { eles: node },
          duration: 300,
        });
      }
    }
  }, [selectedNodeId]);

  const handleZoomIn = useCallback(() => {
    cyRef.current?.zoom(cyRef.current.zoom() * 1.25);
  }, []);

  const handleZoomOut = useCallback(() => {
    cyRef.current?.zoom(cyRef.current.zoom() * 0.8);
  }, []);

  const handleFit = useCallback(() => {
    cyRef.current?.fit(undefined, 30);
  }, []);

  const handleReset = useCallback(() => {
    if (cyRef.current) {
      cyRef.current.elements().removeClass('highlighted faded');
      cyRef.current.fit(undefined, 40);
      setSelectedEntity(null);
    }
  }, []);

  return (
    <div className="graph-canvas-container" style={{ height }}>
      {/* Cytoscape Canvas Target */}
      <div ref={containerRef} className="graph-cytoscape-wrapper" />

      {/* Floating Toolbar Controls */}
      <div className="graph-toolbar">
        <button className="graph-tool-btn" onClick={handleZoomIn} title="Zoom In">
          <ZoomIn size={16} />
        </button>
        <button className="graph-tool-btn" onClick={handleZoomOut} title="Zoom Out">
          <ZoomOut size={16} />
        </button>
        <button className="graph-tool-btn" onClick={handleFit} title="Fit to Viewport">
          <Maximize2 size={16} />
        </button>
        <button className="graph-tool-btn" onClick={handleReset} title="Reset Highlighting">
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Graph Filter & Layout Selectors */}
      <div
        style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          zIndex: 10,
          display: 'flex',
          gap: '8px',
          background: 'rgba(13, 18, 29, 0.85)',
          backdropFilter: 'blur(8px)',
          padding: '6px 10px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Filter size={12} color="var(--text-tertiary)" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as FilterType)}
            style={{
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-xs)',
              fontSize: '11px',
              padding: '3px 6px',
              outline: 'none',
            }}
          >
            <option value="ALL">All Entity Types</option>
            <option value="COMPANY">Companies Only</option>
            <option value="DIRECTOR">Directors Only</option>
            <option value="ADDRESS">Addresses Only</option>
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Eye size={12} color="var(--text-tertiary)" />
          <select
            value={layoutName}
            onChange={(e) => setLayoutName(e.target.value as LayoutName)}
            style={{
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-xs)',
              fontSize: '11px',
              padding: '3px 6px',
              outline: 'none',
            }}
          >
            <option value="fcose">Force-Directed Layout</option>
            <option value="concentric">Concentric Rings</option>
            <option value="breadthfirst">Hierarchical Tree</option>
          </select>
        </div>
      </div>

      {/* Graph Legend */}
      <div className="graph-legend">
        <div className="legend-item">
          <div className="legend-node company" />
          <span>Company Entity</span>
        </div>
        <div className="legend-item">
          <div className="legend-node director" />
          <span>Director / Officer</span>
        </div>
        <div className="legend-item">
          <div className="legend-node address" />
          <span>Registered Address</span>
        </div>
        <div className="legend-item">
          <div className="legend-edge transaction" />
          <span>Fund Transfer / TX</span>
        </div>
      </div>

      {/* Interactive Node Inspector Popover */}
      {showInspectorDrawer && selectedEntity && (
        <NodeInspector
          entity={selectedEntity}
          onClose={() => {
            setSelectedEntity(null);
            cyRef.current?.elements().removeClass('highlighted faded');
          }}
        />
      )}
    </div>
  );
};
