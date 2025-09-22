import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient.js';
import './AuthPage.css';

export default function SignupPage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');

    const { data, error: supabaseError } = await supabase.auth.signUp({ email, password });

    if (supabaseError) {
      setError(supabaseError.message);
    } else if (data.session) {
      navigate('/dashboard');
    } else {
      setError('Check your inbox to confirm your email before logging in.');
    }

    setLoading(false);
  };

  return (
    <div className="auth">
      <div className="auth__card">
        <div>
          <h1>Create your Automation &amp; Abundance account</h1>
          <p>Start your 7-day free trial. No credit card required.</p>
        </div>
        {error && <div className="auth__error" role="alert">{error}</div>}
        <form className="auth__form" onSubmit={handleSignup}>
          <label htmlFor="signup-email">Email</label>
          <input id="signup-email" name="email" type="email" placeholder="you@business.com" required />

          <label htmlFor="signup-password">Password</label>
          <input id="signup-password" name="password" type="password" minLength="6" required />

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Creating account…' : 'Start Free Trial'}
          </button>
        </form>
        <div className="auth__footer">
          Already have an account? <Link to="/login">Log in</Link>
        </div>
      </div>
    </div>
  );
}
