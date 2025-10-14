import './App.css'
import AuthProvider, { useAuth } from './components/Auth/AuthProvider.jsx'
import Login from './components/Auth/Login.jsx'
import MainLayout from './components/Layout/MainLayout.jsx'
import Toolbar from './components/UI/Toolbar.jsx'
import Canvas from './components/Canvas/Canvas.jsx'
import { useRef } from 'react'

function AppContent() {
  const { user, loading } = useAuth();
  const canvasApiRef = useRef(null);
  
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
  if (!user) {
    return <Login />;
  }
  
  return (
    <MainLayout toolbar={<Toolbar onCreateRectangle={() => canvasApiRef.current?.createRectangle()} />}>
      <Canvas onRegisterApi={(api) => { canvasApiRef.current = api; }} />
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
