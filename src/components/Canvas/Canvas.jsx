import { useEffect, useRef, useState } from 'react';
import { Stage, Layer, Rect, Line } from 'react-konva';
import Rectangle from './Rectangle';
import Transformer from './Transformer';
import { RECTANGLE_WIDTH, RECTANGLE_HEIGHT } from '../../utils/constants';
import { useCanvas } from '../../hooks/useCanvas';
import { CANVAS_WIDTH, CANVAS_HEIGHT, GRID_SIZE } from '../../utils/constants';

export default function Canvas({ onRegisterApi }) {
  const containerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const { scale, position, handlePan, handleZoom, setContainerDimensions, centerCanvas, screenToCanvas, setPosition, dragBoundFunc } = useCanvas();
  const [rectangles, setRectangles] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const selectedNodeRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const el = containerRef.current;
    if (!el) return;
    const resize = () => {
      setContainerDimensions(el.clientWidth, el.clientHeight);
      centerCanvas(el.clientWidth, el.clientHeight, 1);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [centerCanvas, setContainerDimensions]);

  const onWheel = (e) => {
    e.evt.preventDefault();
    const oldScale = scale;
    const pointer = stageRef.current.getPointerPosition();
    const mousePointTo = {
      x: (pointer.x - position.x) / oldScale,
      y: (pointer.y - position.y) / oldScale,
    };
    const scaleBy = 1.1;
    const newScale = e.evt.deltaY > 0 ? oldScale / scaleBy : oldScale * scaleBy;
    handleZoom(newScale);
    const newPos = {
      x: pointer.x - mousePointTo.x * newScale,
      y: pointer.y - mousePointTo.y * newScale,
    };
    setPosition(newPos);
  };

  const createRectangle = () => {
    const centerScreen = {
      x: containerRef.current.clientWidth / 2,
      y: containerRef.current.clientHeight / 2,
    };
    const centerCanvasPoint = screenToCanvas(centerScreen.x, centerScreen.y);
    const newRect = {
      id: `${Date.now()}`,
      x: centerCanvasPoint.x - RECTANGLE_WIDTH / 2,
      y: centerCanvasPoint.y - RECTANGLE_HEIGHT / 2,
    };
    setRectangles((prev) => [...prev, newRect]);
    setSelectedId(newRect.id);
  };

  const onSelect = (id) => setSelectedId(id);
  const onDragEnd = (id, pos) => {
    setRectangles((prev) => prev.map((r) => (r.id === id ? { ...r, ...pos } : r)));
  };

  useEffect(() => {
    if (onRegisterApi) {
      onRegisterApi({ createRectangle });
    }
  }, [onRegisterApi]);

  useEffect(() => {
    if (!stageRef.current) return;
    if (!selectedId) {
      selectedNodeRef.current = null;
      return;
    }
    const node = stageRef.current.findOne(`#rect-${selectedId}`);
    selectedNodeRef.current = node || null;
  }, [selectedId, rectangles]);

  return (
    <div ref={containerRef} className="w-full h-[calc(100vh-64px)] bg-gray-100 overflow-hidden">
      {mounted && (
        <Stage
          ref={stageRef}
          width={containerRef.current.clientWidth}
          height={containerRef.current.clientHeight}
          scaleX={scale}
          scaleY={scale}
          x={position.x}
          y={position.y}
          draggable
          dragBoundFunc={dragBoundFunc}
          onDragEnd={(e) => handlePan(e.target.x(), e.target.y())}
          onWheel={onWheel}
          onMouseDown={(e) => {
            const clickedOnEmpty = e.target === e.target.getStage();
            if (clickedOnEmpty) setSelectedId(null);
          }}
        >
          {/* Grid/background */}
          <Layer listening={false}>
            <Rect width={CANVAS_WIDTH} height={CANVAS_HEIGHT} fill="#ffffff" shadowBlur={0} />
            {/* Vertical grid lines */}
            {Array.from({ length: Math.ceil(CANVAS_WIDTH / GRID_SIZE) + 1 }).map((_, i) => (
              <Line key={`v-${i}`} points={[i * GRID_SIZE, 0, i * GRID_SIZE, CANVAS_HEIGHT]} stroke="#e5e7eb" strokeWidth={1} />
            ))}
            {/* Horizontal grid lines */}
            {Array.from({ length: Math.ceil(CANVAS_HEIGHT / GRID_SIZE) + 1 }).map((_, i) => (
              <Line key={`h-${i}`} points={[0, i * GRID_SIZE, CANVAS_WIDTH, i * GRID_SIZE]} stroke="#e5e7eb" strokeWidth={1} />
            ))}
            {/* Boundary rectangle */}
            <Rect width={CANVAS_WIDTH} height={CANVAS_HEIGHT} stroke="#cbd5e1" strokeWidth={2} />
          </Layer>

          {/* Objects/UI layer */}
          <Layer>
            {rectangles.map((r) => (
              <Rectangle key={r.id} id={r.id} x={r.x} y={r.y} isSelected={selectedId === r.id} onSelect={onSelect} onDragEnd={onDragEnd} />)
            )}
            {/* Transformer shows when selected */}
            <Transformer selectedNode={selectedNodeRef.current} />
          </Layer>
        </Stage>
      )}
    </div>
  );
}


