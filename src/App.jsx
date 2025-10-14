import './App.css'
import AuthProvider, { useAuth } from './components/Auth/AuthProvider.jsx'
import Login from './components/Auth/Login.jsx'
import MainLayout from './components/Layout/MainLayout.jsx'
import Toolbar from './components/UI/Toolbar.jsx'
import Canvas from './components/Canvas/Canvas.jsx'

function AppContent() {
  const { user, loading } = useAuth();
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
  if (!user) {
    return <Login />;
  }
  return (
    <MainLayout toolbar={<Toolbar />}>
      <Canvas />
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
