import { useEffect, useRef, useState } from 'react';
import { Link, PageShell, buttonVariants, useNavigate } from '@adorzia/ui';

import { isAuthenticated, login } from '../services/auth';

/**
 * Entry point for Studio sign-in. Starts Keycloak Authorization Code + PKCE
 * immediately and keeps a manual retry button available.
 */
export function LoginPage() {
  const navigate = useNavigate();
  const startedRef = useRef(false);
  const [error, setError] = useState<string | null>(null);

  function startSignIn() {
    setError(null);
    void login().catch((cause: unknown) => {
      setError(
        cause instanceof Error ? cause.message : 'Unable to start sign-in.',
      );
    });
  }

  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/dashboard', { replace: true });
      return;
    }
    if (startedRef.current) return;
    startedRef.current = true;
    startSignIn();
  }, [navigate]);

  return (
    <PageShell
      title="Sign in to Adorzia Studio"
      description="Continue with your Adorzia designer or team account using secure Keycloak sign-in."
      layout="centered"
    >
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
        <p className="text-sm text-muted-foreground">
          You are being redirected to the Adorzia identity provider. If nothing
          happens, use the button below to continue.
        </p>
        <button
          type="button"
          onClick={startSignIn}
          className={buttonVariants({ variant: 'primary', size: 'sm' })}
        >
          Continue to sign in
        </button>
        {error ? (
          <p role="alert" className="text-sm text-error-text">
            {error}
          </p>
        ) : null}
        <Link
          to="/dashboard"
          className="text-sm font-medium text-link underline-offset-4 hover:underline"
        >
          Back to Studio
        </Link>
      </div>
    </PageShell>
  );
}
