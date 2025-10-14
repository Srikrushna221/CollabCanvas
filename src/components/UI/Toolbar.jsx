export default function Toolbar({ onCreateRectangle }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-semibold">CollabCanvas</span>
      <button
        className="py-1 px-3 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={onCreateRectangle}
      >
        Create Rectangle
      </button>
    </div>
  );
}


