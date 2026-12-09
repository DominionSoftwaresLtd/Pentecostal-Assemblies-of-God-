import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const GoogleCallback = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  useEffect(() => {
    const completeGoogleAuth = async () => {
      try {
        const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
        const accessToken = hashParams.get('access_token');
        if (!accessToken) {
          setError('Google sign-in was cancelled or did not return a token.');
          return;
        }

        const res = await fetch('/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ accessToken })
        });
        const data = await res.json();

        if (!res.ok || !data.success || !data.user) {
          setError(data.message || 'Unable to complete Google sign-in.');
          return;
        }

        localStorage.removeItem('kemt_admin_token');
        localStorage.removeItem('kemt_admin_user');
        localStorage.setItem('kemt_member_token', data.token);
        localStorage.setItem('kemt_current_user', JSON.stringify(data.user));
        window.dispatchEvent(new Event('kemt_auth_change'));
        navigate('/', { replace: true });
      } catch {
        setError('Network error completing Google sign-in.');
      }
    };

    completeGoogleAuth();
  }, [navigate]);

  return (
    <div className="auth-page-wrapper">
      <div className="auth-form-container">
        <div className="auth-form-card" style={{ textAlign: 'center', padding: '2.2rem' }}>
          {error ? (
            <>
              <h2 className="auth-form-title" style={{ color: '#dc2626' }}>Sign-In Issue</h2>
              <p className="auth-form-sub">{error}</p>
              <button className="auth-submit-btn" onClick={() => navigate('/login')}>
                Back to Login
              </button>
            </>
          ) : (
            <>
              <i className="fas fa-spinner fa-spin" style={{ fontSize: '1.8rem', color: '#E87D1E', marginBottom: '14px', display: 'block' }}></i>
              <h2 className="auth-form-title">Signing You In...</h2>
              <p className="auth-form-sub">Loading your Google profile and church account.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default GoogleCallback;
