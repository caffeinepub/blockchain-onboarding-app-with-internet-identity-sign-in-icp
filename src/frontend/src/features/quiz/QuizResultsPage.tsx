import { useNavigate } from '@tanstack/react-router';
import { CheckCircle2, XCircle, RotateCcw, BookOpen, Home } from 'lucide-react';
import { quizQuestions } from './quizQuestions';
import { useGetQuizResult, useGetQuizAnswers } from './useQuizResult';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';

export default function QuizResultsPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: savedResult } = useGetQuizResult();
  const quizAnswersData = useGetQuizAnswers();

  // Get results from cache or use saved results
  const selectedAnswers = quizAnswersData?.selectedAnswers;
  const score = quizAnswersData?.score ?? (savedResult ? Number(savedResult.score) : 0);
  const totalQuestions = quizQuestions.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  const getScoreMessage = () => {
    if (percentage === 100) return "Perfect! You're a blockchain expert! 🌟";
    if (percentage >= 80) return "Excellent work! You've mastered the basics! 🎉";
    if (percentage >= 60) return "Good job! You're on the right track! 👍";
    return "Keep learning! Review the lessons and try again! 📚";
  };

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 max-w-4xl">
      {/* Score Card */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 sm:p-12 text-center mb-8 border border-primary/20 animate-fade-in">
        <div className="mb-6">
          <div className="text-6xl sm:text-7xl font-bold text-foreground mb-2">
            {percentage}%
          </div>
          <div className="text-xl text-muted-foreground mb-4">
            {score} out of {totalQuestions} correct
          </div>
          <p className="text-lg font-medium text-foreground">
            {getScoreMessage()}
          </p>
        </div>

        {isAuthenticated && savedResult && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium">
            <CheckCircle2 className="w-4 h-4" />
            <span>Score saved to your profile</span>
          </div>
        )}
      </div>

      {/* Review Answers */}
      {selectedAnswers && (
        <div className="space-y-6 mb-8">
          <h2 className="font-display text-2xl font-bold text-foreground">Review Your Answers</h2>
          
          {quizQuestions.map((question, index) => {
            const userAnswer = selectedAnswers[index];
            const isCorrect = userAnswer === question.correctAnswer;

            return (
              <div
                key={question.id}
                className="bg-card rounded-xl shadow-soft border border-border p-6 animate-fade-in"
              >
                <div className="flex items-start gap-3 mb-4">
                  {isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  ) : (
                    <XCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">
                      Question {index + 1}: {question.question}
                    </h3>
                    
                    <div className="space-y-2 mb-3">
                      <div className={`p-3 rounded-lg ${isCorrect ? 'bg-primary/10' : 'bg-destructive/10'}`}>
                        <span className="text-sm font-medium text-muted-foreground">Your answer: </span>
                        <span className="text-foreground">{question.options[userAnswer]}</span>
                      </div>
                      
                      {!isCorrect && (
                        <div className="p-3 rounded-lg bg-primary/10">
                          <span className="text-sm font-medium text-muted-foreground">Correct answer: </span>
                          <span className="text-foreground">{question.options[question.correctAnswer]}</span>
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {question.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigate({ to: '/quiz' })}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Retake Quiz</span>
        </button>

        <button
          onClick={() => navigate({ to: '/glossary' })}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-all border border-border"
        >
          <BookOpen className="w-5 h-5" />
          <span>Browse Glossary</span>
        </button>

        <button
          onClick={() => navigate({ to: '/' })}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-muted text-muted-foreground font-medium hover:bg-muted/80 transition-all"
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </button>
      </div>
    </div>
  );
}

