import { Rect } from 'react-konva';
import { RECTANGLE_WIDTH, RECTANGLE_HEIGHT, RECTANGLE_COLOR } from '../../utils/constants';

export default function Rectangle({ id, x, y, isSelected, onSelect, onDragEnd }) {
  return (
    <Rect
      id={`rect-${id}`}
      x={x}
      y={y}
      width={RECTANGLE_WIDTH}
      height={RECTANGLE_HEIGHT}
      fill={RECTANGLE_COLOR}
      cornerRadius={4}
      draggable
      shadowForStrokeEnabled={false}
      onMouseDown={(e) => {
        e.cancelBubble = true;
        onSelect(id);
      }}
      onDragEnd={(e) => onDragEnd(id, { x: e.target.x(), y: e.target.y() })}
    />
  );
}


