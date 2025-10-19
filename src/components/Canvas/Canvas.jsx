import { useEffect, useRef, useState } from 'react';
import { Stage, Layer, Rect, Line } from 'react-konva';
import Rectangle from './Rectangle';
import Circle from './Circle';
import Transformer from './Transformer';
import { RECTANGLE_WIDTH, RECTANGLE_HEIGHT, CANVAS_ID, GRID_SIZE as GRID, CANVAS_WIDTH as BOARD_W, CANVAS_HEIGHT as BOARD_H } from '../../utils/constants';
import { useCanvas } from '../../hooks/useCanvas';
import { CANVAS_WIDTH, CANVAS_HEIGHT, GRID_SIZE } from '../../utils/constants';
import { createObject, updateObject, subscribeToObjects } from '../../services/database';
import { db } from '../../services/firebase';

export default function Canvas({ onRegisterApi, onScaleChange, tool = 'select' }) {
  const containerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const { scale, position, handlePan, handleZoom, setZoomScale, setContainerDimensions, centerCanvas, screenToCanvas, dragBoundFunc } = useCanvas();
  const [rectangles, setRectangles] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const selectedNodeRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const el = containerRef.current;
    if (!el) return;
    // Initial fit once
    setContainerDimensions(el.clientWidth, el.clientHeight);
    const scaleX = el.clientWidth / BOARD_W;
    const scaleY = el.clientHeight / BOARD_H;
    const best = Math.min(scaleX, scaleY);
    centerCanvas(el.clientWidth, el.clientHeight, best);
    // On resize, only update container dims to preserve current zoom/position
    const onResize = () => {
      const el2 = containerRef.current;
      if (!el2) return;
      setContainerDimensions(el2.clientWidth, el2.clientHeight);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [centerCanvas, setContainerDimensions]);


  const createRectangle = () => {
    const centerScreen = {
      x: (position.x + BOARD_W * scale / 2),
      y: (position.y + BOARD_H * scale / 2),
    };
    const centerCanvasPoint = screenToCanvas(centerScreen.x, centerScreen.y);
    const newRect = {
      id: `${Date.now()}`,
      x: centerCanvasPoint.x - RECTANGLE_WIDTH / 2,
      y: centerCanvasPoint.y - RECTANGLE_HEIGHT / 2,
      width: RECTANGLE_WIDTH,
      height: RECTANGLE_HEIGHT,
    };
    // Immediately update local state
    setRectangles((prev) => [...prev, newRect]);
    // Also persist remotely if database is configured
    if (db) {
      createObject(CANVAS_ID, newRect.id, {
        x: newRect.x,
        y: newRect.y,
        width: newRect.width,
        height: newRect.height,
      });
    }
    setSelectedId(newRect.id);
  };

  const createCircle = () => {
    const centerScreen = {
      x: (position.x + BOARD_W * scale / 2),
      y: (position.y + BOARD_H * scale / 2),
    };
    const centerCanvasPoint = screenToCanvas(centerScreen.x, centerScreen.y);
    const radius = 50;
    const newCircle = {
      id: `${Date.now()}`,
      type: 'circle',
      x: centerCanvasPoint.x - radius,
      y: centerCanvasPoint.y - radius,
      radius,
    };
    setRectangles((prev) => [...prev, newCircle]);
    if (db) {
      createObject(CANVAS_ID, newCircle.id, {
        type: 'circle',
        x: newCircle.x,
        y: newCircle.y,
        radius: newCircle.radius,
      });
    }
    setSelectedId(newCircle.id);
  };

  const onSelect = (id) => setSelectedId(id);
  const onDragEnd = (id, pos) => {
    // Update local state
    setRectangles((prev) => prev.map((r) => (r.id === id ? { ...r, ...pos } : r)));
    // Persist remotely if available
    if (db) updateObject(CANVAS_ID, id, pos);
  };
  const onTransformEnd = (id, updates) => {
    // Update local state
    setRectangles((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
    // Persist remotely if available
    if (db) updateObject(CANVAS_ID, id, updates);
  };

  useEffect(() => {
    if (onRegisterApi) {
      onRegisterApi({
        createRectangle,
        createCircle,
        zoomIn: () => handleZoom(scale * 1.1),
        zoomOut: () => handleZoom(scale / 1.1),
        fitToScreen: () => {
          const el = containerRef.current;
          if (!el) return;
          const scaleX = el.clientWidth / CANVAS_WIDTH;
          const scaleY = el.clientHeight / CANVAS_HEIGHT;
          const best = Math.min(scaleX, scaleY);
          centerCanvas(el.clientWidth, el.clientHeight, best);
        },
        getScale: () => scale,
        setScale: (s) => setZoomScale(s),
      });
    }
  }, [onRegisterApi, handleZoom, scale, centerCanvas, setZoomScale]);
  // Subscribe to stored objects only if database is configured
  useEffect(() => {
    if (!db) return;
    const unsubscribe = subscribeToObjects(CANVAS_ID, (dataMap) => {
      const list = Object.entries(dataMap).map(([id, val]) => ({ id, ...val }));
      setRectangles(list);
    });
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  // Notify parent about scale changes
  useEffect(() => {
    if (onScaleChange) onScaleChange(scale);
  }, [scale, onScaleChange]);

  useEffect(() => {
    if (!stageRef.current) return;
    if (!selectedId) {
      selectedNodeRef.current = null;
      return;
    }
    const nodeRect = stageRef.current.findOne(`#rect-${selectedId}`);
    const nodeCircle = stageRef.current.findOne(`#circle-${selectedId}`);
    selectedNodeRef.current = nodeRect || nodeCircle || null;
  }, [selectedId, rectangles]);

  const stageWidth = containerRef.current?.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 0);
  const stageHeight = containerRef.current?.clientHeight || (typeof window !== 'undefined' ? window.innerHeight : 0);
  const boardFits = BOARD_W * scale <= stageWidth && BOARD_H * scale <= stageHeight;

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden"
      style={{ height: '100vh', background: 'linear-gradient(180deg, #f9fafb 0%, #f3f4f6 100%)' }}
    >
      {mounted && (
        <Stage
          ref={stageRef}
          width={stageWidth}
          height={stageHeight}
          scaleX={scale}
          scaleY={scale}
          x={position.x}
          y={position.y}
          draggable={tool === 'hand' && !boardFits}
          style={{ cursor: tool === 'hand' ? 'grab' : tool === 'zoomIn' ? 'zoom-in' : tool === 'zoomOut' ? 'zoom-out' : 'default' }}
          dragBoundFunc={dragBoundFunc}
          onDragMove={(e) => handlePan(e.target.x(), e.target.y())}
          onDragEnd={(e) => handlePan(e.target.x(), e.target.y())}
          onMouseDown={(e) => {
            const stage = e.target.getStage();
            const isShape = typeof e.target.name === 'function' && e.target.name() === 'shape';
            const clickedOnEmpty = e.target === stage || !isShape;
            if (tool === 'zoomIn' || tool === 'zoomOut') {
              const pointer = stage.getPointerPosition();
              const direction = tool === 'zoomIn' ? 1.1 : 1 / 1.1;
              handleZoom(scale * direction, pointer.x, pointer.y);
              return;
            }
            if (clickedOnEmpty) setSelectedId(null);
          }}
        >
          {/* Grid/background */}
          <Layer listening={false}>
            <Rect width={BOARD_W} height={BOARD_H} fill="#ffffff" cornerRadius={12} shadowColor="#000" shadowOpacity={0.03} shadowBlur={10} />
            {/* Vertical grid lines */}
            {Array.from({ length: Math.ceil(BOARD_W / GRID) + 1 }).map((_, i) => (
              <Line key={`v-${i}`} points={[i * GRID, 0, i * GRID, BOARD_H]} stroke="#e5e7eb" strokeWidth={1} dash={[2, 2]} />
            ))}
            {/* Horizontal grid lines */}
            {Array.from({ length: Math.ceil(BOARD_H / GRID) + 1 }).map((_, i) => (
              <Line key={`h-${i}`} points={[0, i * GRID, BOARD_W, i * GRID]} stroke="#e5e7eb" strokeWidth={1} dash={[2, 2]} />
            ))}
            {/* Boundary rectangle */}
            <Rect width={BOARD_W} height={BOARD_H} stroke="#cbd5e1" strokeWidth={2} cornerRadius={12} />
          </Layer>

          {/* Objects/UI layer */}
          <Layer>
            {rectangles.map((r) => (
              r.radius != null ? (
                <Circle
                  key={r.id}
                  id={r.id}
                  x={r.x}
                  y={r.y}
                  radius={r.radius}
                  isSelected={selectedId === r.id}
                  onSelect={onSelect}
                  onDragEnd={onDragEnd}
                  onTransformEnd={onTransformEnd}
                  tool={tool}
                />
              ) : (
                <Rectangle
                  key={r.id}
                  id={r.id}
                  x={r.x}
                  y={r.y}
                  width={r.width}
                  height={r.height}
                  isSelected={selectedId === r.id}
                  onSelect={onSelect}
                  onDragEnd={onDragEnd}
                  onTransformEnd={onTransformEnd}
                  tool={tool}
                />
              )
            ))}
            {/* Transformer shows when selected */}
            <Transformer selectedNode={selectedNodeRef.current} />
          </Layer>
        </Stage>
      )}
    </div>
  );
}


