import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ForceGraph2D from 'react-force-graph-2d';
import { normalizeGraph, filterGraphByLocal } from '../../utils/graphFilters';
import { fetchGraphData } from '../../utils/publishData';
import { toNoteHref } from '../../utils/notePaths';
import {
  fitLabel,
  getLabelPresentation,
  getLinkOpacity,
  rankNodesForLabels,
  reserveLabelBox,
} from './graphVisuals';
import './GraphView.css';

const THEMES = {
  dark: {
    node: '#e4b684', nodeHover: '#ffffff', nodeHighlight: '#ffe197', nodeMuted: 'rgba(255, 240, 212, 0.25)',
    edge: 'rgba(216, 162, 71, 0.25)', edgeAlpha: 0.8, edgeHighlight: '#ffe197', edgeHighlightAlpha: 0.9,
    text: 'rgba(255, 240, 212, 0.85)', textHighlight: '#ffffff',
  },
  light: {
    node: '#b0804b', nodeHover: '#1c160e', nodeHighlight: '#996316', nodeMuted: 'rgba(44, 35, 20, 0.15)',
    edge: 'rgba(180, 127, 45, 0.3)', edgeAlpha: 0.8, edgeHighlight: '#996316', edgeHighlightAlpha: 0.9,
    text: 'rgba(44, 35, 20, 0.8)', textHighlight: '#1c160e',
  }
};

export default function MiniGraph({ graphData: propGraphData, currentSlug: propCurrentSlug, expandHref, theme = 'dark' }) {
  const containerRef = useRef(null);
  const fgRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [internalGraphData, setInternalGraphData] = useState(null);
  const [hoverNode, setHoverNode] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 300, height: 300 });
  const activeTheme = theme === 'light' ? THEMES.light : THEMES.dark;
  const draggedNodeRef = useRef(null);
  const labelBoxesRef = useRef([]);
  const initialFitKeyRef = useRef('');

  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' ? window.innerWidth <= 768 : false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  const highlightNodes = useRef(new Set());
  const highlightLinks = useRef(new Set());

  const graphData = propGraphData || internalGraphData;

  const currentSlug = useMemo(() => {
    if (propCurrentSlug !== undefined) return propCurrentSlug;
    const match = location.pathname.match(/^\/note\/(.+)$/);
    return match ? decodeURIComponent(match[1]) : null;
  }, [location, propCurrentSlug]);

  useEffect(() => {
    if (propGraphData) return;
    fetchGraphData()
      .then(setInternalGraphData)
      .catch((err) => { console.warn('[MiniGraph] Failed to load graph data:', err.message); });
  }, [propGraphData]);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    // setTimeout to ensure it resizes after layout is settled
    setTimeout(handleResize, 50);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const visibleGraphData = useMemo(() => {
    if (!graphData) return null;
    // Use local filter when on a note page, otherwise show full graph
    const data = currentSlug ? filterGraphByLocal(graphData, currentSlug) : normalizeGraph(graphData);
    
    const degrees = new Map();
    data.links.forEach(l => {
      const source = typeof l.source === 'object' ? l.source.id : l.source;
      const target = typeof l.target === 'object' ? l.target.id : l.target;
      degrees.set(source, (degrees.get(source) || 0) + 1);
      degrees.set(target, (degrees.get(target) || 0) + 1);
    });
    
    const nodes = data.nodes.map(n => ({ ...n, degree: degrees.get(n.id) || 0 }));
    return {
      nodes: rankNodesForLabels(nodes),
      links: data.links.map(l => ({ ...l }))
    };
  }, [graphData, currentSlug]);

  const handleNodeHover = useCallback((node) => {
    if (draggedNodeRef.current && node !== draggedNodeRef.current) {
      return;
    }
    highlightNodes.current.clear();
    highlightLinks.current.clear();
    
    if (node && visibleGraphData) {
      highlightNodes.current.add(node.id);
      visibleGraphData.links.forEach(link => {
        if (link.source.id === node.id || link.target.id === node.id) {
          highlightLinks.current.add(link);
          highlightNodes.current.add(link.source.id === node.id ? link.target.id : link.source.id);
        }
      });
    }
    
    setHoverNode(node || null);
  }, [visibleGraphData]);

  const handleEngineStop = useCallback(() => {
    const fitKey = `${currentSlug || ''}|${visibleGraphData?.nodes?.length || 0}`;
    if (initialFitKeyRef.current === fitKey) return;
    initialFitKeyRef.current = fitKey;

    if (fgRef.current && currentSlug) {
      const node = visibleGraphData?.nodes.find(n => n.id === currentSlug || n.slug === currentSlug);
      if (node) {
        fgRef.current.centerAt(node.x, node.y, 1000);
        fgRef.current.zoom(1.8, 1000);
      }
    }
  }, [currentSlug, visibleGraphData]);


  
  const paintNode = useCallback((node, ctx, globalScale) => {
    const isHovered = hoverNode?.id === node.id;
    const isHighlight = highlightNodes.current.has(node.id);
    const isSelf = currentSlug && (node.id === currentSlug || node.slug === currentSlug);
    
    const radius = Math.max(1.0, Math.min(4.0, 1.0 + Math.sqrt(node.degree) * 0.3));
    
    let color = activeTheme.node;
    if (hoverNode) {
      if (isHovered) color = activeTheme.nodeHover;
      else if (isSelf) color = activeTheme.nodeHighlight;
      else if (!isHighlight) color = activeTheme.nodeMuted;
    } else if (isSelf) {
      color = activeTheme.nodeHighlight;
    }
    
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.globalAlpha = hoverNode && !isHighlight && !isHovered ? 0.3 : 1;
    ctx.fill();
    ctx.globalAlpha = 1;
    
    const totalNodesCount = visibleGraphData?.nodes?.length || 0;
    const focused = isSelf || isHighlight || isHovered;
    const label = getLabelPresentation({
      node,
      globalScale,
      totalNodes: totalNodesCount,
      focused,
      compact: true,
    });

    if (label.visible) {
      ctx.font = `${isSelf ? '600' : '400'} ${label.fontSize}px Inter, "Segoe UI", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const text = fitLabel(ctx, node.title, label.maxWidth);
      const textWidth = ctx.measureText(text).width;
      const textY = node.y + radius + label.gap;
      const padding = 2 / Math.max(globalScale, 0.01);
      const canDraw = label.allLabels || reserveLabelBox(labelBoxesRef.current, {
        left: node.x - textWidth / 2 - padding,
        right: node.x + textWidth / 2 + padding,
        top: textY - padding,
        bottom: textY + label.fontSize * 1.2 + padding,
      }, focused);

      if (!canDraw) return;
      ctx.fillStyle = isSelf ? activeTheme.textHighlight : activeTheme.text;
      const interactionOpacity = hoverNode && !isHighlight && !isHovered ? 0.16 : 1;
      ctx.globalAlpha = label.opacity * interactionOpacity;
      if (theme !== 'light') {
        ctx.lineWidth = 1 / Math.max(globalScale, 0.01);
        ctx.strokeStyle = 'rgba(18, 11, 8, 0.72)';
        ctx.strokeText(text, node.x, textY);
      }
      ctx.fillText(text, node.x, textY);
      ctx.globalAlpha = 1;
    }
  }, [hoverNode, currentSlug, visibleGraphData, activeTheme, theme]);

  const paintLink = useCallback((link, ctx, globalScale) => {
    const isHighlight = highlightLinks.current.has(link);
    
    ctx.beginPath();
    ctx.moveTo(link.source.x, link.source.y);
    ctx.lineTo(link.target.x, link.target.y);
    
    if (hoverNode && isHighlight) {
      ctx.strokeStyle = activeTheme.edgeHighlight;
      ctx.globalAlpha = activeTheme.edgeHighlightAlpha;
      ctx.lineWidth = 1.5 / globalScale;
    } else {
      ctx.strokeStyle = activeTheme.edge;
      ctx.globalAlpha = hoverNode ? 0.05 : getLinkOpacity(globalScale, true) * 1.6;
      ctx.lineWidth = 0.5 / globalScale;
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }, [hoverNode, activeTheme]);

  const handleRenderFramePre = useCallback(() => {
    labelBoxesRef.current.length = 0;
  }, []);

  useEffect(() => {
    if (fgRef.current && visibleGraphData) {
      const el = fgRef.current;
      const nodeCount = visibleGraphData.nodes.length;
      const chargeStrength = -Math.max(50, Math.min(180, nodeCount * 0.8 + 30));
      const linkDistance = Math.max(35, Math.min(75, nodeCount * 0.2 + 25));
      
      el.d3Force('charge').strength(chargeStrength);
      
      const linkForce = el.d3Force('link');
      if (linkForce) {
        linkForce
          .distance(linkDistance)
          .strength(link => 1 / Math.min(link.source.degree || 1, link.target.degree || 1));
      }
      el.d3ReheatSimulation();
    }
  }, [visibleGraphData]);
  
  const paintPointerArea = useCallback((node, color, ctx, globalScale) => {
    const radius = Math.max(1, Math.min(4, 1 + Math.sqrt(node.degree) * 0.5)) + 6 / globalScale;
    const hitRadius = Math.max(8, radius);
    ctx.beginPath();
    ctx.arc(node.x, node.y, hitRadius, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  }, []);

  if (isMobile) {
    return null;
  }

  return (
    <div className={`mini-graph-container ${currentSlug ? 'publishLocal' : ''}`} ref={containerRef}>
      <span className="mini-graph-label">关系图谱</span>
      <Link 
        to={expandHref || (currentSlug ? `/graph?local=${encodeURIComponent(currentSlug)}` : '/graph')} 
        state={{ backgroundLocation: location }}
        className="mini-graph-expand"
        title="在全屏查看图谱"
      >
        ↗
      </Link>
      {visibleGraphData ? (
        <ForceGraph2D
          ref={fgRef}
          width={dimensions.width}
          height={dimensions.height}
          graphData={visibleGraphData}
          nodeCanvasObject={paintNode}
          linkCanvasObject={paintLink}
          onRenderFramePre={handleRenderFramePre}
          nodePointerAreaPaint={paintPointerArea}
          onNodeHover={handleNodeHover}
          onNodeDrag={(node) => {
            draggedNodeRef.current = node;
            handleNodeHover(node);
          }}
          onNodeDragEnd={() => {
            draggedNodeRef.current = null;
            handleNodeHover(null);
          }}
          onNodeClick={(node) => navigate(toNoteHref(node.slug ?? node.id))}
          onEngineStop={handleEngineStop}
          warmupTicks={200}
          d3VelocityDecay={0.4}
          d3AlphaDecay={0.1}
          enableZoomInteraction={true}
          enablePanInteraction={true}
          enableNodeDrag={true}
          minZoom={0.5}
          maxZoom={8}
        />
      ) : (
        <div className="mini-graph-empty">加载中...</div>
      )}
    </div>
  );
}
