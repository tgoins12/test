import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient.js';
import './AuthPage.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');

    const { error: supabaseError } = await supabase.auth.signInWithPassword({ email, password });

    if (supabaseError) {
      setError(supabaseError.message);
      setLoading(false);
      return;
    }

    navigate('/dashboard');
  };

  return (
    <div className="auth">
      <div className="auth__card">
        <div>
          <h1>Welcome back to Automation &amp; Abundance</h1>
          <p>Log in to continue building automated leverage.</p>
        </div>
        {error && <div className="auth__error" role="alert">{error}</div>}
        <form className="auth__form" onSubmit={handleLogin}>
          <label htmlFor="login-email">Email</label>
          <input id="login-email" name="email" type="email" placeholder="you@business.com" required />

          <label htmlFor="login-password">Password</label>
          <input id="login-password" name="password" type="password" required />

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Logging in…' : 'Log In'}
          </button>
        </form>
        <div className="auth__footer">
          New here? <Link to="/signup">Start your free trial</Link>
        </div>
      </div>
    </div>
  );
}
