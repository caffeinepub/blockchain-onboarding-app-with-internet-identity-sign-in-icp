import { useNavigate, useRouterState } from '@tanstack/react-router';
import { Menu, X, BookOpen } from 'lucide-react';
import { useState } from 'react';
import LoginButton from '../auth/LoginButton';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';

export default function Header() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const { identity } = useInternetIdentity();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAuthenticated = !!identity;
  const currentPath = routerState.location.pathname;

  const handleNavigation = (path: string) => {
    navigate({ to: path });
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavigation('/')}
            className="flex items-center space-x-2 font-display font-bold text-xl text-foreground hover:text-primary transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span>BlockchainLearn</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => handleNavigation('/onboarding')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPath === '/onboarding'
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
            >
              Learn
            </button>
            <button
              onClick={() => handleNavigation('/glossary')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPath === '/glossary'
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
            >
              Glossary
            </button>
            <button
              onClick={() => handleNavigation('/quiz')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPath === '/quiz' || currentPath === '/quiz/results'
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
            >
              Quiz
            </button>
            <button
              onClick={() => handleNavigation('/guestbook')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPath === '/guestbook'
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
            >
              Guestbook
            </button>
            <button
              onClick={() => handleNavigation('/profile')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPath === '/profile'
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
            >
              My Profile
            </button>
          </nav>

          {/* Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated && (
              <div className="text-xs text-muted-foreground px-3 py-1.5 bg-secondary/50 rounded-full">
                Connected
              </div>
            )}
            <LoginButton />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/40 animate-fade-in">
            <nav className="flex flex-col space-y-2">
              <button
                onClick={() => handleNavigation('/onboarding')}
                className={`px-4 py-2 rounded-md text-sm font-medium text-left transition-colors ${
                  currentPath === '/onboarding'
                    ? 'bg-secondary text-secondary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                Learn
              </button>
              <button
                onClick={() => handleNavigation('/glossary')}
                className={`px-4 py-2 rounded-md text-sm font-medium text-left transition-colors ${
                  currentPath === '/glossary'
                    ? 'bg-secondary text-secondary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                Glossary
              </button>
              <button
                onClick={() => handleNavigation('/quiz')}
                className={`px-4 py-2 rounded-md text-sm font-medium text-left transition-colors ${
                  currentPath === '/quiz' || currentPath === '/quiz/results'
                    ? 'bg-secondary text-secondary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                Quiz
              </button>
              <button
                onClick={() => handleNavigation('/guestbook')}
                className={`px-4 py-2 rounded-md text-sm font-medium text-left transition-colors ${
                  currentPath === '/guestbook'
                    ? 'bg-secondary text-secondary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                Guestbook
              </button>
              <button
                onClick={() => handleNavigation('/profile')}
                className={`px-4 py-2 rounded-md text-sm font-medium text-left transition-colors ${
                  currentPath === '/profile'
                    ? 'bg-secondary text-secondary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                My Profile
              </button>
            </nav>
            <div className="mt-4 pt-4 border-t border-border/40 flex flex-col space-y-3">
              {isAuthenticated && (
                <div className="text-xs text-muted-foreground px-4 py-2 bg-secondary/50 rounded-md text-center">
                  Connected
                </div>
              )}
              <LoginButton />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
