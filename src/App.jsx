import './App.css'
import AuthProvider, { useAuth } from './components/Auth/AuthProvider.jsx'
import Login from './components/Auth/Login.jsx'

function AppContent() {
  const { user, loading } = useAuth();
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
  if (!user) {
    return <Login />;
  }
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-xl">Welcome, {user.displayName || user.email}</h1>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
