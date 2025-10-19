import { useAuth } from '../Auth/AuthProvider.jsx';

export default function Toolbar({
  tool,
  setTool,
  scale = 1,
  zoomMin = 0.1,
  zoomMax = 3,
  onCreateRectangle,
  onCreateCircle,
  onZoomIn,
  onZoomOut,
  onFitToScreen,
}) {
  const { signOut } = useAuth();
  const btn =
    'inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50';
  const active = 'ring-2 ring-brand-500';
  return (
    <div className="flex flex-col items-center gap-2 py-3 h-full">
      <button className={`${btn} ${tool === 'hand' ? active : ''}`} onClick={() => setTool('hand')} title="Hand">✋</button>
      <button className={`${btn} ${tool === 'rect' ? active : ''}`} onClick={onCreateRectangle} title="Rectangle">▭</button>
      <button className={`${btn} ${tool === 'circle' ? active : ''}`} onClick={onCreateCircle} title="Circle">◯</button>
      <div className="h-px w-8 bg-gray-200 my-1" />
      <button className={`${btn} ${tool === 'zoomOut' ? active : ''}`} onClick={() => setTool('zoomOut')} disabled={scale <= zoomMin + 0.0001} title="Zoom out tool">−</button>
      <button className={`${btn}`} onClick={onFitToScreen} title="Fit">⤢</button>
      <button className={`${btn} ${tool === 'zoomIn' ? active : ''}`} onClick={() => setTool('zoomIn')} disabled={scale >= zoomMax - 0.0001} title="Zoom in tool">+</button>
      <span className="text-xs text-gray-600 mt-1">{Math.round(scale * 100)}%</span>

      <div className="flex-1" />
      <button
        type="button"
        className="mt-auto inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
        onClick={signOut}
        title="Sign out"
      >
        Sign out
      </button>
    </div>
  );
}


