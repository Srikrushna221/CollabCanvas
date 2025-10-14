export default function MainLayout({ toolbar, children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="h-16 border-b bg-white flex items-center px-4">
        {toolbar}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}


