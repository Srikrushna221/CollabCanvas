import { Rect } from 'react-konva';
import { RECTANGLE_COLOR } from '../../utils/constants';

export default function Rectangle({ id, x, y, width, height, isSelected, onSelect, onDragEnd, onTransformEnd }) {
  return (
    <Rect
      id={`rect-${id}`}
      x={x}
      y={y}
      width={width}
      height={height}
      fill={RECTANGLE_COLOR}
      stroke="red"
      strokeWidth={2}
      cornerRadius={4}
      draggable
      shadowForStrokeEnabled={false}
      onMouseDown={(e) => {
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
        onTransformEnd(id, { x: node.x(), y: node.y(), width: newWidth, height: newHeight });
      }}
    />
  );
}


