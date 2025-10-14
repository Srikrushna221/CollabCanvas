import { useEffect, useRef, useState } from 'react';
import { Stage, Layer, Rect, Line } from 'react-konva';
import { useCanvas } from '../../hooks/useCanvas';
import { CANVAS_WIDTH, CANVAS_HEIGHT, GRID_SIZE } from '../../utils/constants';

export default function Canvas() {
  const containerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const { scale, position, handlePan, handleZoom, setContainerDimensions, centerCanvas } = useCanvas();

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
    const direction = e.evt.deltaY > 0 ? -0.1 : 0.1;
    const next = scale + direction;
    handleZoom(next);
  };

  return (
    <div ref={containerRef} className="w-full h-[calc(100vh-64px)] bg-gray-100 overflow-hidden">
      {mounted && (
        <Stage
          width={containerRef.current.clientWidth}
          height={containerRef.current.clientHeight}
          scaleX={scale}
          scaleY={scale}
          x={position.x}
          y={position.y}
          draggable
          dragBoundFunc={(pos) => pos}
          onDragEnd={(e) => handlePan(e.target.x(), e.target.y())}
          onWheel={onWheel}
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

          {/* Objects/UI layers will be added in later PRs */}
          <Layer />
        </Stage>
      )}
    </div>
  );
}


