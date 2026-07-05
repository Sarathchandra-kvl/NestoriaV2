import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { GoogleLogin } from '@react-oauth/google';

import Icon from '../components/Icon.jsx';
import Photo from '../components/Photo.jsx';
import { authAPI } from '../lib/api.js';
import { loginSchema, signupSchema } from '../lib/schemas.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { login: setSession } = useAuth();
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState(params.get('role') === 'host' ? 'host' : 'customer');
  const [err,  setErr]  = useState(null);

  const schema = mode === 'login' ? loginSchema : signupSchema;
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSuccess = (data) => {
    setSession(data.token, { ...data.user, role });
    const next = params.get('next');
    navigate(next || (role === 'host' ? '/host/dashboard' : '/'), { replace: true });
  };

  const loginMut  = useMutation({
    mutationFn: (body) => authAPI.login(body),
    onSuccess,
    onError: (e) => {
      const raw = e.response?.data?.error || 'Login failed';
      // Generic "Invalid credentials" usually means wrong role toggle on a freshly-seeded DB.
      const hint = raw === 'Invalid credentials'
        ? ` Double-check the email, password, and the "I'm travelling / I'm hosting" toggle above.`
        : '';
      setErr(raw + hint);
    },
  });
  const signupMut = useMutation({ mutationFn: (body) => authAPI.register(body), onSuccess, onError: (e) => setErr(e.response?.data?.error || 'Signup failed') });
  const googleMut = useMutation({ mutationFn: (body) => authAPI.google(body),   onSuccess, onError: (e) => setErr(e.response?.data?.error || 'Google sign-in failed') });

  const onSubmit = (values) => {
    setErr(null);
    if (mode === 'login') loginMut.mutate({ role, ...values });
    else signupMut.mutate({ role, ...values });
  };

  const pending = loginMut.isPending || signupMut.isPending || googleMut.isPending;

  return (
    <div className="auth">
      <div className="auth-side">
        <Photo hue="dusk" src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&auto=format&fit=crop" alt="Resort" />
        <div className="auth-quote">
          <span className="eyebrow" style={{ color: 'white', opacity: 0.85 }}>— From the journal</span>
          <h2 className="h-2 mt-4" style={{ color: 'white' }}>"Hospitality is not about what is given, but what is felt when the door opens."</h2>
          <span className="mono">— From the Journal, Vol. II</span>
        </div>
      </div>

      <div className="auth-form-wrap" style={{ background: 'var(--bg-inset)', position: 'relative', overflow: 'hidden' }}>
        {/* Subtle decorative gradient orb in the background of the form side */}
        <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '50%', height: '50%', background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)', opacity: 0.5, filter: 'blur(60px)', zIndex: 0 }} />
        
        <div className="card-flat fade-up" style={{ position: 'relative', zIndex: 1, padding: '48px', width: '100%', maxWidth: 460, background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.5)', boxShadow: '0 24px 48px rgba(0,0,0,0.03)' }}>
          <form className="auth-form" style={{ maxWidth: '100%' }} onSubmit={handleSubmit(onSubmit)}>
          <div className="eyebrow mb-3">— {mode === 'login' ? 'Welcome back' : 'New to Nestoria'}</div>
          <h1 className="h-2 mb-6">{mode === 'login' ? 'Sign in.' : 'Join a community of mindful travellers.'}</h1>

          <div className="auth-tabs">
            <button type="button" className={`auth-tab ${mode==='login' ? 'is-active' : ''}`}  onClick={() => { setMode('login');  setErr(null); }}>Sign in</button>
            <button type="button" className={`auth-tab ${mode==='signup' ? 'is-active' : ''}`} onClick={() => { setMode('signup'); setErr(null); }}>Create account</button>
          </div>

          <div className="role-toggle">
            <button type="button" className={role==='customer' ? 'is-active' : ''} onClick={() => setRole('customer')}>I'm travelling</button>
            <button type="button" className={role==='host'     ? 'is-active' : ''} onClick={() => setRole('host')}>I'm hosting</button>
          </div>

          {mode === 'signup' && (
            <div className="field mb-3">
              <label className="field-label">Name</label>
              <input className="input" placeholder="Your full name" {...register('full_name')} />
              {errors.full_name && <small style={{ color: 'var(--danger)' }}>{errors.full_name.message}</small>}
            </div>
          )}

          <div className="field mb-3">
            <label className="field-label">Email</label>
            <input className="input" type="email" placeholder="you@example.com" {...register('email')} />
            {errors.email && <small style={{ color: 'var(--danger)' }}>{errors.email.message}</small>}
          </div>

          {mode === 'signup' && (
            <div className="field mb-3">
              <label className="field-label">Phone (optional)</label>
              <input className="input" placeholder="+91 …" {...register('phone')} />
            </div>
          )}

          <div className="field mb-4">
            <label className="field-label">Password</label>
            <input className="input" type="password" placeholder="••••••••" {...register('password')} />
            {errors.password && <small style={{ color: 'var(--danger)' }}>{errors.password.message}</small>}
          </div>

          {err && <p style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 12 }}>{err}</p>}

          <button className="btn btn-primary btn-lg mt-6" style={{ width: '100%', borderRadius: 12 }} disabled={pending}>
            {pending ? 'Please wait…' : (mode === 'login' ? 'Sign in' : 'Create account')}
          </button>

          <div className="row mt-4" style={{ gap: 12, alignItems: 'center' }}>
            <hr className="divider" style={{ flex: 1 }} />
            <span className="text-muted" style={{ fontSize: 12 }}>or continue with</span>
            <hr className="divider" style={{ flex: 1 }} />
          </div>

          <div className="mt-4">
            {import.meta.env.VITE_GOOGLE_CLIENT_ID ? (
              <div style={{ position: 'relative', width: '100%' }}>
                {/* Visible editorial button — clicks pass through to the overlay below */}
                <button type="button" className="btn btn-ghost btn-lg" style={{ width: '100%', pointerEvents: 'none' }}>
                  <Icon name="google" size={16} />
                  {mode === 'login' ? 'Continue with Google' : 'Sign up with Google'}
                </button>
                {/* Real Google button rendered on top, fully transparent. Sized to fully cover our pill. */}
                <div
                  aria-hidden
                  style={{
                    position: 'absolute', inset: 0,
                    opacity: 0,
                    colorScheme: 'light',
                    overflow: 'hidden',
                  }}
                >
                  <GoogleLogin
                    onSuccess={(cred) => googleMut.mutate({ role, credential: cred.credential })}
                    onError={() => setErr('Google sign-in was cancelled or failed.')}
                    theme="outline"
                    size="large"
                    width="380"
                    text={mode === 'login' ? 'signin_with' : 'signup_with'}
                  />
                </div>
              </div>
            ) : (
              <button type="button" className="btn btn-ghost btn-lg" style={{ width: '100%' }} disabled>
                <Icon name="google" size={16} /> Google sign-in (set VITE_GOOGLE_CLIENT_ID)
              </button>
            )}
          </div>

          <p className="text-muted mt-6" style={{ fontSize: 12, textAlign: 'center' }}>
            By continuing, you agree to our <Link to="/legal" style={{ borderBottom: '1px solid var(--line-strong)' }}>Terms</Link>.
          </p>
          </form>
        </div>
      </div>
    </div>
  );
}
