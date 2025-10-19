import { useState } from 'react';
import { signInWithGoogle, signInWithEmail, signUpWithEmail, resetPassword } from '../../services/auth';

export default function Login() {
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const isValidEmail = /\S+@\S+\.\S+/.test(email);
  const minPasswordLength = 6;
  const isValidPassword = password.length >= minPasswordLength;

  const handleGoogleSignIn = async () => {
    try {
      setError(null);
      setSuccess(null);
      await signInWithGoogle();
    } catch (e) {
      setError(e.message || 'Sign-in failed');
    }
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      setSuccess(null);
      if (mode === 'signin') {
        await signInWithEmail(email, password);
      } else {
        await signUpWithEmail(email, password);
      }
    } catch (e) {
      setError(e.message || 'Authentication failed');
    }
  };

  const handleReset = async () => {
    try {
      setError(null);
      setSuccess(null);
      if (!email) {
        setError('Enter your email to receive reset link');
        return;
      }
      await resetPassword(email);
      setSuccess('Password reset email sent. Check your inbox.');
    } catch (e) {
      setError(e.message || 'Password reset failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow w-full max-w-sm text-left">
        <h1 className="text-2xl font-semibold mb-4">{mode === 'signin' ? 'Sign in' : 'Create account'}</h1>
        {success && <p className="text-green-600 text-sm mb-3">{success}</p>}
        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

        <form onSubmit={handleEmailSubmit} className="space-y-3 mb-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (!emailTouched) setEmailTouched(true);
              }}
              onBlur={() => setEmailTouched(true)}
              required
              className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              aria-invalid={emailTouched && !isValidEmail}
            />
            {emailTouched && !isValidEmail && email && (
              <p className="mt-1 text-xs text-red-600">Enter a valid email address</p>
            )}
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (!passwordTouched) setPasswordTouched(true);
              }}
              onBlur={() => setPasswordTouched(true)}
              required
              className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              aria-invalid={passwordTouched && !isValidPassword}
            />
            <p className="mt-1 text-xs text-gray-500">Minimum {minPasswordLength} characters</p>
            {passwordTouched && !isValidPassword && password && (
              <p className="mt-1 text-xs text-red-600">Password must be at least {minPasswordLength} characters</p>
            )}
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-gray-800 text-white rounded hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!isValidEmail || !isValidPassword}
          >
            {mode === 'signin' ? 'Sign in' : 'Sign up'}
          </button>
        </form>

        <button
          className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 mb-3"
          onClick={handleGoogleSignIn}
        >
          Continue with Google
        </button>

        <div className="flex items-center justify-between text-sm">
          <button
            type="button"
            className="text-blue-600 hover:underline"
            onClick={() => {
              setMode(mode === 'signin' ? 'signup' : 'signin');
              setError(null);
              setSuccess(null);
            }}
          >
            {mode === 'signin' ? 'Create account' : 'Have an account? Sign in'}
          </button>
          <button type="button" className="text-blue-600 hover:underline" onClick={handleReset}>
            Forgot password?
          </button>
        </div>
      </div>
    </div>
  );
}


