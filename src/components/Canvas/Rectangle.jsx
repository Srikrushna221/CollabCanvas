import { Rect } from 'react-konva';
import { RECTANGLE_COLOR, CANVAS_WIDTH, CANVAS_HEIGHT } from '../../utils/constants';

export default function Rectangle({ id, x, y, width, height, isSelected, onSelect, onDragEnd, onTransformEnd, tool }) {
  return (
    <Rect
      id={`rect-${id}`}
      name="shape"
      x={x}
      y={y}
      width={width}
      height={height}
      fill={RECTANGLE_COLOR}
      stroke={isSelected ? '#1e293b' : '#334155'}
      strokeWidth={isSelected ? 3 : 1.5}
      cornerRadius={8}
      draggable={tool !== 'zoomIn' && tool !== 'zoomOut'}
      dragBoundFunc={(pos) => {
        const maxX = CANVAS_WIDTH - width;
        const maxY = CANVAS_HEIGHT - height;
        const clampedX = Math.max(0, Math.min(pos.x, maxX));
        const clampedY = Math.max(0, Math.min(pos.y, maxY));
        return { x: clampedX, y: clampedY };
      }}
      shadowForStrokeEnabled={false}
      shadowColor="#000"
      shadowOpacity={isSelected ? 0.15 : 0.08}
      shadowBlur={isSelected ? 16 : 8}
      shadowOffset={{ x: 0, y: 1 }}
      onClick={(e) => {
        e.cancelBubble = true;
        onSelect(id);
      }}
      onDragEnd={(e) => onDragEnd(id, { x: e.target.x(), y: e.target.y() })}
      onTransformEnd={(e) => {
        const node = e.target;
        const scaleX = node.scaleX();
        const scaleY = node.scaleY();
        node.scaleX(1);
        node.scaleY(1);
        const newWidth = Math.max(20, node.width() * scaleX);
        const newHeight = Math.max(20, node.height() * scaleY);
        const maxX = CANVAS_WIDTH - newWidth;
        const maxY = CANVAS_HEIGHT - newHeight;
        const nextX = Math.max(0, Math.min(node.x(), maxX));
        const nextY = Math.max(0, Math.min(node.y(), maxY));
        onTransformEnd(id, { x: nextX, y: nextY, width: newWidth, height: newHeight });
      }}
    />
  );
}


