import { useNavigate } from '@tanstack/react-router';
import { ArrowRight, Shield, BookOpen, Award, Sparkles, ExternalLink } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function LandingPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background via-secondary/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>Start Your Blockchain Journey</span>
              </div>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Discover the World of{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Blockchain
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Learn blockchain fundamentals, create your secure Internet Identity account, and master the basics through interactive lessons and quizzes.
              </p>

              <div className="bg-card/50 border border-border rounded-lg p-4 max-w-2xl">
                <p className="text-base text-foreground leading-relaxed">
                  <span className="font-semibold">DMC Technologies</span> helps you open your first crypto account and discover the world of blockchain with the Internet Computer.{' '}
                  <a
                    href="https://www.dmc-technologies.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:text-primary/80 font-medium underline underline-offset-2 transition-colors"
                  >
                    Learn more on our website
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate({ to: '/onboarding' })}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all shadow-md hover:shadow-lg"
                >
                  <span>Start Learning</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => navigate({ to: '/glossary' })}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-secondary text-secondary-foreground font-semibold text-lg hover:bg-secondary/80 transition-all border border-border"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Browse Glossary</span>
                </button>
              </div>
            </div>

            <div className="relative lg:h-[500px] flex items-center justify-center">
              <img
                src="/assets/generated/hero-illustration.dim_1600x900.png"
                alt="Blockchain learning illustration"
                className="w-full h-auto rounded-2xl shadow-medium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Learn With Us?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A beginner-friendly approach to understanding blockchain technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-8 shadow-soft border border-border hover:shadow-medium transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">Step-by-Step Learning</h3>
              <p className="text-muted-foreground leading-relaxed">
                Progress through carefully crafted lessons covering blockchain fundamentals, wallets, tokens, and smart contracts.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 shadow-soft border border-border hover:shadow-medium transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">Secure Identity</h3>
              <p className="text-muted-foreground leading-relaxed">
                Create your account using Internet Identity - a secure, privacy-focused authentication system built on ICP.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 shadow-soft border border-border hover:shadow-medium transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-chart-2" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">Test Your Knowledge</h3>
              <p className="text-muted-foreground leading-relaxed">
                Reinforce your learning with interactive quizzes and track your progress as you master blockchain concepts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 sm:p-12 lg:p-16 text-center border border-primary/20">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Begin?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {isAuthenticated 
                ? "Continue your blockchain learning journey"
                : "Sign in with Internet Identity to save your progress and earn achievements"
              }
            </p>
            <button
              onClick={() => navigate({ to: '/onboarding' })}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all shadow-md hover:shadow-lg"
            >
              <span>{isAuthenticated ? 'Continue Learning' : 'Get Started'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
