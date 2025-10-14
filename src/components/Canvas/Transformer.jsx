import { useEffect, useRef } from 'react';
import { Transformer as KonvaTransformer } from 'react-konva';

export default function Transformer({ selectedNode }) {
  const trRef = useRef(null);

  useEffect(() => {
    const transformer = trRef.current;
    if (!transformer) return;
    if (selectedNode) {
      transformer.nodes([selectedNode]);
      transformer.getLayer()?.batchDraw();
    } else {
      transformer.nodes([]);
      transformer.getLayer()?.batchDraw();
    }
  }, [selectedNode]);

  return (
    <KonvaTransformer
      ref={trRef}
      rotateEnabled={false}
      enabledAnchors={[]}
      anchorSize={6}
    />
  );
}


