import { Circle as KCircle } from 'react-konva';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '../../utils/constants';

export default function Circle({ id, x, y, radius, isSelected, onSelect, onDragEnd, onTransformEnd, tool }) {
  return (
    <KCircle
      id={`circle-${id}`}
      name="shape"
      x={x + radius}
      y={y + radius}
      radius={radius}
      fill="#10b981"
      stroke={isSelected ? '#1e293b' : '#334155'}
      strokeWidth={isSelected ? 3 : 1.5}
      draggable={tool !== 'zoomIn' && tool !== 'zoomOut'}
      shadowColor="#000"
      shadowOpacity={isSelected ? 0.15 : 0.08}
      shadowBlur={isSelected ? 16 : 8}
      shadowOffset={{ x: 0, y: 1 }}
      onClick={(e) => {
        e.cancelBubble = true;
        onSelect(id);
      }}
      dragBoundFunc={(pos) => {
        const maxX = CANVAS_WIDTH - radius * 2;
        const maxY = CANVAS_HEIGHT - radius * 2;
        const clampedX = Math.max(0 + radius, Math.min(pos.x, maxX + radius));
        const clampedY = Math.max(0 + radius, Math.min(pos.y, maxY + radius));
        return { x: clampedX, y: clampedY };
      }}
      onDragEnd={(e) => onDragEnd(id, { x: e.target.x() - radius, y: e.target.y() - radius })}
      onTransformEnd={(e) => {
        const node = e.target;
        const scaleX = node.scaleX();
        node.scaleX(1);
        node.scaleY(1);
        const newRadius = Math.max(10, node.radius() * scaleX);
        const maxX = CANVAS_WIDTH - newRadius * 2;
        const maxY = CANVAS_HEIGHT - newRadius * 2;
        const nextX = Math.max(0, Math.min(node.x() - newRadius, maxX));
        const nextY = Math.max(0, Math.min(node.y() - newRadius, maxY));
        onTransformEnd(id, { x: nextX, y: nextY, radius: newRadius });
      }}
    />
  );
}


