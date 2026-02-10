import { useNavigate } from '@tanstack/react-router';
import { Award, ArrowRight, BookOpen, RotateCcw } from 'lucide-react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetQuizResult } from '../quiz/useQuizResult';

export default function CompletionPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: quizResult } = useGetQuizResult();

  return (
    <div className="container mx-auto px-4 py-12 sm:py-16 max-w-3xl">
      <div className="text-center mb-12 animate-fade-in">
        <div className="mb-8 flex justify-center">
          <img
            src="/assets/generated/completion-badge.dim_512x512.png"
            alt="Completion badge"
            className="w-48 h-48 object-contain"
          />
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
          Congratulations! 🎉
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          You've completed the blockchain fundamentals course. You now understand the core concepts of blockchain technology, wallets, tokens, and the Internet Computer.
        </p>
      </div>

      {/* Stats Card */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 mb-8 border border-primary/20">
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-1">8</div>
            <div className="text-sm text-muted-foreground">Lessons Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-1">
              {quizResult ? `${Number(quizResult.score)}/${Number(quizResult.totalQuestions)}` : '—'}
            </div>
            <div className="text-sm text-muted-foreground">Quiz Score</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-4">
        <button
          onClick={() => navigate({ to: '/quiz' })}
          className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all shadow-md hover:shadow-lg"
        >
          <Award className="w-6 h-6" />
          <span>{quizResult ? 'Retake the Quiz' : 'Take the Quiz'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          onClick={() => navigate({ to: '/glossary' })}
          className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg bg-secondary text-secondary-foreground font-semibold text-lg hover:bg-secondary/80 transition-all border border-border"
        >
          <BookOpen className="w-6 h-6" />
          <span>Browse Glossary</span>
        </button>

        <button
          onClick={() => navigate({ to: '/onboarding' })}
          className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg bg-muted text-muted-foreground font-medium hover:bg-muted/80 transition-all"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Review Lessons</span>
        </button>
      </div>

      {!isAuthenticated && (
        <div className="mt-8 p-6 bg-accent/10 border border-accent/20 rounded-lg text-center">
          <p className="text-foreground mb-4">
            <strong>Sign in to save your progress and quiz results!</strong>
          </p>
          <p className="text-sm text-muted-foreground">
            Your achievements will be preserved across sessions when you authenticate with Internet Identity.
          </p>
        </div>
      )}
    </div>
  );
}

