import './App.css'
import AuthProvider, { useAuth } from './components/Auth/AuthProvider.jsx'
import Login from './components/Auth/Login.jsx'
import MainLayout from './components/Layout/MainLayout.jsx'
import Toolbar from './components/UI/Toolbar.jsx'
import Canvas from './components/Canvas/Canvas.jsx'
import { useRef, useState } from 'react'

function AppContent() {
  const { user, loading } = useAuth();
  const canvasApiRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [tool, setTool] = useState('select');
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-flex items-center gap-3 text-gray-700">
          <svg className="animate-spin h-5 w-5 text-brand-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
          </svg>
          <span>Loading...</span>
        </div>
      </div>
    );
  }
  if (!user) {
    return <Login />;
  }
  
  return (
    <MainLayout sidebar={
      <Toolbar
        tool={tool}
        setTool={setTool}
        scale={scale}
        zoomMin={0.1}
        zoomMax={3}
        onCreateRectangle={() => canvasApiRef.current?.createRectangle()}
        onCreateCircle={() => canvasApiRef.current?.createCircle?.()}
        onZoomIn={() => canvasApiRef.current?.zoomIn?.()}
        onZoomOut={() => canvasApiRef.current?.zoomOut?.()}
        onFitToScreen={() => canvasApiRef.current?.fitToScreen?.()}
      />
    }>
      <Canvas onRegisterApi={(api) => { canvasApiRef.current = api; }} onScaleChange={setScale} tool={tool} />
    </MainLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
