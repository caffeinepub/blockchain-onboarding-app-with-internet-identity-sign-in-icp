import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { AlertCircle } from 'lucide-react';
import { quizQuestions } from './quizQuestions';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useSaveQuizResult, useSetQuizAnswers } from './useQuizResult';

export default function QuizPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const saveResultMutation = useSaveQuizResult();
  const setQuizAnswers = useSetQuizAnswers();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(quizQuestions.length).fill(-1));

  const question = quizQuestions[currentQuestion];
  const isLastQuestion = currentQuestion === quizQuestions.length - 1;
  const hasAnswered = selectedAnswers[currentQuestion] !== -1;

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      handleSubmit();
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    const score = selectedAnswers.reduce((acc, answer, index) => {
      return acc + (answer === quizQuestions[index].correctAnswer ? 1 : 0);
    }, 0);

    // Store answers in React Query cache for results page
    setQuizAnswers({ selectedAnswers, score });

    if (isAuthenticated) {
      await saveResultMutation.mutateAsync({
        score: BigInt(score),
        totalQuestions: BigInt(quizQuestions.length)
      });
    }

    navigate({ to: '/quiz/results' });
  };

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 max-w-3xl">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">
            Question {currentQuestion + 1} of {quizQuestions.length}
          </span>
          <span className="text-sm font-medium text-foreground">
            {selectedAnswers.filter(a => a !== -1).length} answered
          </span>
        </div>
        <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Auth Notice */}
      {!isAuthenticated && (
        <div className="mb-8 p-4 bg-accent/10 border border-accent/20 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-foreground">
              <strong>Sign in to save your quiz results!</strong> You can take the quiz without signing in, but your score won't be saved.
            </p>
          </div>
        </div>
      )}

      {/* Question Card */}
      <div className="bg-card rounded-2xl shadow-medium border border-border p-6 sm:p-8 mb-8 animate-fade-in">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-8">
          {question.question}
        </h2>

        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswers[currentQuestion] === index;
            return (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                className={`
                  w-full text-left p-4 rounded-lg border-2 transition-all
                  ${isSelected
                    ? 'border-primary bg-primary/10 shadow-sm'
                    : 'border-border hover:border-primary/50 hover:bg-secondary/50'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0
                    ${isSelected ? 'border-primary bg-primary' : 'border-muted-foreground'}
                  `}>
                    {isSelected && <div className="w-3 h-3 rounded-full bg-primary-foreground" />}
                  </div>
                  <span className="text-foreground">{option}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handleBack}
          disabled={currentQuestion === 0}
          className="px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Back
        </button>

        <button
          onClick={handleNext}
          disabled={!hasAnswered || saveResultMutation.isPending}
          className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saveResultMutation.isPending ? 'Submitting...' : isLastQuestion ? 'Submit Quiz' : 'Next'}
        </button>
      </div>
    </div>
  );
}

