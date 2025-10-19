import { Group, Circle, Text } from 'react-konva';

export default function Cursor({ x, y, userName, color = '#10b981' }) {
  return (
    <Group x={x} y={y} listening={false}>
      <Circle radius={4} fill={color} />
      <Text text={userName || 'User'} x={6} y={-6} fontSize={12} fill="#334155" />
    </Group>
  );
}




