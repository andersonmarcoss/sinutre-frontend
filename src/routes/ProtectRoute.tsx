import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { getToken } from '@/lib/api';
import { exchangeAuthCode } from '@/services/authService';

function getAuthCodeFromUrl(): string | null {
  const params = new URLSearchParams(window.location.search);
  return params.get('code');
}

export function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { loading, refreshUser } = useAuth();

  const [token, setLocalToken] = useState<string | null>(() => getToken());
  const [pendingCode, setPendingCode] = useState<string | null>(() =>
    getAuthCodeFromUrl(),
  );

  useEffect(() => {
    if (!pendingCode) return;

    if (window.location.search.includes('code=')) {
      window.history.replaceState({}, '', window.location.pathname);
    }

    let cancelled = false;

    exchangeAuthCode(pendingCode)
      .then(async (newToken) => {
        await refreshUser();
        if (!cancelled) {
          setLocalToken(newToken);
          setPendingCode(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPendingCode(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [pendingCode, refreshUser]);

  if (pendingCode) {
    return (
      <div className="min-h-screen flex items-center justify-center text-base-content/60">
        Autenticando...
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-base-content/60">
        Carregando...
      </div>
    );
  }

  return <>{children}</>;
}