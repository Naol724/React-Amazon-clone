import React, { useState, useContext, useEffect } from 'react'
import Classes from './Signup.module.css'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { auth, googleProvider } from '../../Utility/firebase'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
} from 'firebase/auth'
import { ClipLoader } from 'react-spinners'
import { DataContext } from "../../Components/DataProvider/DataProvider"
import { Type } from '../../Utility/action.Type';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mapAuthError(code, message) {
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address (example: name@email.com).';
    case 'auth/missing-email':
      return 'Email is required.';
    case 'auth/missing-password':
      return 'Password is required.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Please try again.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Please sign in.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google sign-in was cancelled.';
    case 'auth/popup-blocked':
      return 'Pop-up was blocked by your browser. Please allow pop-ups and try again.';
    case 'auth/unauthorized-domain':
      return 'This site domain is not authorized in Firebase. Add your Render/Vercel domain under Firebase Authentication → Settings → Authorized domains.';
    case 'auth/operation-not-allowed':
      return 'Google sign-in is not enabled. Enable the Google provider in Firebase Authentication → Sign-in method.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method.';
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.';
    case 'auth/internal-error':
      return 'Google sign-in failed due to a configuration issue. Check that Google provider is enabled in Firebase.';
    default: {
      if (message && !/^Error\.?$/i.test(message.trim()) && !/^Firebase:\s*Error/i.test(message)) {
        return message;
      }
      if (code) {
        return `Sign-in failed (${code}). Please try again or use email/password.`;
      }
      return 'Authentication failed. Please try again.';
    }
  }
}

function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState({
    signIn: false,
    signUp: false,
    google: false,
  });

  const [, dispatch] = useContext(DataContext);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location?.state?.redirect || '/';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Complete Google redirect sign-in (used when popup is blocked on deployed hosts)
  useEffect(() => {
    let active = true;

    getRedirectResult(auth)
      .then((result) => {
        if (!active || !result?.user) return;
        dispatch({ type: Type.SET_USER, user: result.user });
        navigate(redirectTo);
      })
      .catch((err) => {
        if (!active) return;
        setError(mapAuthError(err.code, err.message));
      });

    return () => {
      active = false;
    };
  }, [dispatch, navigate, redirectTo]);

  const validateCredentials = () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Email is required.');
      return null;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Please enter a valid email address (example: name@email.com).');
      return null;
    }
    if (!password) {
      setError('Password is required.');
      return null;
    }
    if (password.length < 6) {
      setError('Password should be at least 6 characters.');
      return null;
    }
    return trimmedEmail;
  };

  const googleSignIn = async () => {
    setError('');
    setLoading({ signIn: false, signUp: false, google: true });

    try {
      const userInfo = await signInWithPopup(auth, googleProvider);
      dispatch({ type: Type.SET_USER, user: userInfo.user });
      navigate(redirectTo);
    } catch (err) {
      // On deployed sites, popups are often blocked — fall back to redirect flow
      if (
        err.code === 'auth/popup-blocked' ||
        err.code === 'auth/operation-not-supported-in-this-environment'
      ) {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectErr) {
          setError(mapAuthError(redirectErr.code, redirectErr.message));
        }
      } else {
        setError(mapAuthError(err.code, err.message));
      }
    } finally {
      setLoading({ signIn: false, signUp: false, google: false });
    }
  };

  const authHandler = async (e, mode) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = validateCredentials();
    if (!trimmedEmail) return;

    const authMode = mode || e.target.name;

    if (authMode === 'signIn') {
      setLoading({ signIn: true, signUp: false, google: false });
      try {
        const userInfo = await signInWithEmailAndPassword(auth, trimmedEmail, password);
        dispatch({ type: Type.SET_USER, user: userInfo.user });
        navigate(redirectTo);
      } catch (err) {
        setError(mapAuthError(err.code, err.message));
      } finally {
        setLoading({ signIn: false, signUp: false, google: false });
      }
      return;
    }

    setLoading({ signIn: false, signUp: true, google: false });
    try {
      const userInfo = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
      dispatch({ type: Type.SET_USER, user: userInfo.user });
      navigate(redirectTo);
    } catch (err) {
      setError(mapAuthError(err.code, err.message));
    } finally {
      setLoading({ signIn: false, signUp: false, google: false });
    }
  };

  const busy = loading.signIn || loading.signUp || loading.google;

  return (
    <section className={Classes.login}>
      <Link to="/" aria-label="Amazon home" className={Classes.logo_link}>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/archive/a/a9/20220213013321%21Amazon_logo.svg"
          alt="Amazon"
          className={Classes.brand_logo}
        />
      </Link>

      <div className={Classes.login_container}>
        <h1>Sign In</h1>

        {location?.state?.msg && (
          <p className={Classes.redirect_msg} role="status">
            {location.state.msg}
          </p>
        )}

        <form onSubmit={(e) => authHandler(e, 'signIn')} noValidate>
          <div>
            <label htmlFor="email">Email</label>
            <input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              placeholder="name@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              type="password"
              id="password"
              name="password"
              autoComplete="current-password"
              placeholder="At least 6 characters"
              minLength={6}
              required
            />
          </div>

          <button
            name="signIn"
            type="submit"
            className={Classes.login_signInButton}
            disabled={busy}
          >
            {loading.signIn ? <ClipLoader color="#000" size={15} /> : 'Sign In'}
          </button>
        </form>

        <p className={Classes.legal}>
          By signing-in you agree to Amazon&apos;s Conditions of Use &amp; Sale.
          Please see our Privacy Notice, our Cookies Notice and our
          Interest-Based Ads Notice.
        </p>

        <button
          name="signUp"
          type="button"
          onClick={(e) => authHandler(e, 'signUp')}
          className={Classes.login_registerButton}
          disabled={busy}
        >
          {loading.signUp ? (
            <ClipLoader color="#000" size={15} />
          ) : (
            'Create your Amazon Account'
          )}
        </button>

        <div className={Classes.divider}>
          <span>or</span>
        </div>

        <button
          type="button"
          onClick={googleSignIn}
          className={Classes.google_button}
          disabled={busy}
        >
          {loading.google ? (
            <ClipLoader color="#444" size={16} />
          ) : (
            <>
              <img
                className={Classes.google_icon}
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt=""
              />
              <span className={Classes.google_text}>Continue with Google</span>
            </>
          )}
        </button>

        {error && (
          <p className={Classes.error_msg} role="alert">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}

export default Auth;
