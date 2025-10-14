import { useState } from 'react';
import { signInWithGoogle } from '../../services/auth';

export default function Login() {
  const [error, setError] = useState(null);

  const handleSignIn = async () => {
    try {
      setError(null);
      await signInWithGoogle();
    } catch (e) {
      setError(e.message || 'Sign-in failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow w-full max-w-sm text-center">
        <h1 className="text-2xl font-semibold mb-4">Sign in</h1>
        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
        <button
          className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={handleSignIn}
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
}


