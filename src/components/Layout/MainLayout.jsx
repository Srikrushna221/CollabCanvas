export default function MainLayout({ sidebar, children }) {
  return (
    <div className="min-h-screen w-full bg-white text-gray-900 flex">
      <aside className="w-16 sm:w-20 md:w-24 border-r bg-white">
        <div className="h-16 flex items-center justify-center border-b">
          <div className="h-8 w-8 rounded bg-brand-600" />
        </div>
        <div className="p-2">{sidebar}</div>
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}


