import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { LogIn, LogOut, Loader2 } from 'lucide-react';

export default function LoginButton() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  const isAuthenticated = !!identity;
  const disabled = loginStatus === 'logging-in';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <button
      onClick={handleAuth}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg
        font-medium text-sm transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${
          isAuthenticated
            ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border'
            : 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md'
        }
      `}
    >
      {loginStatus === 'logging-in' ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Connecting...</span>
        </>
      ) : isAuthenticated ? (
        <>
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </>
      ) : (
        <>
          <LogIn className="w-4 h-4" />
          <span>Sign In</span>
        </>
      )}
    </button>
  );
}

