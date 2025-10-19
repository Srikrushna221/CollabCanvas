import { useCallback, useMemo, useState } from 'react';
import { CANVAS_WIDTH, CANVAS_HEIGHT, ZOOM_MIN, ZOOM_MAX } from '../utils/constants';

export function useCanvas() {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  const clampScale = useCallback((next) => {
    if (next < ZOOM_MIN) return ZOOM_MIN;
    if (next > ZOOM_MAX) return ZOOM_MAX;
    return next;
  }, []);

  const clampPosition = useCallback(
    (nextPos) => {
      // If container dimensions are not established yet, do not clamp.
      if (!containerSize.width || !containerSize.height) {
        return nextPos;
      }
      const workspaceWidth = CANVAS_WIDTH * scale;
      const workspaceHeight = CANVAS_HEIGHT * scale;
      // If board is smaller than container, lock position to centered
      if (workspaceWidth <= containerSize.width && workspaceHeight <= containerSize.height) {
        const centerX = (containerSize.width - workspaceWidth) / 2;
        const centerY = (containerSize.height - workspaceHeight) / 2;
        return { x: centerX, y: centerY };
      }
      const minX = Math.min(0, containerSize.width - workspaceWidth);
      const minY = Math.min(0, containerSize.height - workspaceHeight);
      const maxX = 0;
      const maxY = 0;
      return {
        x: Math.max(minX, Math.min(nextPos.x, maxX)),
        y: Math.max(minY, Math.min(nextPos.y, maxY)),
      };
    },
    [containerSize.height, containerSize.width, scale]
  );

  const handleZoom = useCallback((nextScale, zoomCenterScreenX, zoomCenterScreenY) => {
    setScale((currentScale) => {
      const clamped = clampScale(nextScale);
      const cx = typeof zoomCenterScreenX === 'number' ? zoomCenterScreenX : containerSize.width / 2;
      const cy = typeof zoomCenterScreenY === 'number' ? zoomCenterScreenY : containerSize.height / 2;
      setPosition((currentPos) => {
        const canvasX = (cx - currentPos.x) / currentScale;
        const canvasY = (cy - currentPos.y) / currentScale;
        const newX = cx - canvasX * clamped;
        const newY = cy - canvasY * clamped;
        return clampPosition({ x: newX, y: newY });
      });
      return clamped;
    });
  }, [clampScale, clampPosition, containerSize.height, containerSize.width]);

  const setZoomScale = useCallback((nextScale) => {
    handleZoom(nextScale);
  }, [handleZoom]);

  const handlePan = useCallback((x, y) => {
    // avoid tiny jitter by rounding to half-pixels
    const next = { x: Math.round(x * 2) / 2, y: Math.round(y * 2) / 2 };
    setPosition(clampPosition(next));
  }, [clampPosition]);

  const centerCanvas = useCallback((width, height, desiredScale) => {
    setScale((current) => {
      const s = clampScale(desiredScale ?? current);
      const centeredX = (width - CANVAS_WIDTH * s) / 2;
      const centeredY = (height - CANVAS_HEIGHT * s) / 2;
      setPosition({ x: centeredX, y: centeredY });
      return s;
    });
  }, [clampScale]);

  const setContainerDimensions = useCallback((width, height) => {
    setContainerSize({ width, height });
  }, []);

  const screenToCanvas = useCallback(
    (screenX, screenY) => {
      return {
        x: (screenX - position.x) / scale,
        y: (screenY - position.y) / scale,
      };
    },
    [position.x, position.y, scale]
  );

  const dragBoundFunc = useMemo(() => {
    return (pos) => clampPosition(pos);
  }, [clampPosition]);

  return {
    scale,
    position,
    containerSize,
    handleZoom,
    setZoomScale,
    handlePan,
    centerCanvas,
    setContainerDimensions,
    screenToCanvas,
    dragBoundFunc,
    setScale, // exposed for advanced scenarios
    setPosition, // exposed for advanced scenarios
  };
}


