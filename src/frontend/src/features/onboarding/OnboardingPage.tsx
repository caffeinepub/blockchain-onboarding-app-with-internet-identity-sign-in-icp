import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ChevronLeft, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { onboardingSteps } from './onboardingSteps';
import OnboardingProgressIndicator from './OnboardingProgressIndicator';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetOnboardingProgress, useSaveOnboardingProgress } from './useOnboardingProgress';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const { data: savedProgress, isLoading: progressLoading, isFetched } = useGetOnboardingProgress();
  const saveProgressMutation = useSaveOnboardingProgress();

  const [currentStep, setCurrentStep] = useState(0);
  const [hasInitialized, setHasInitialized] = useState(false);

  // Initialize from saved progress
  useEffect(() => {
    if (isAuthenticated && isFetched && savedProgress && !hasInitialized) {
      setCurrentStep(Number(savedProgress.currentStep));
      setHasInitialized(true);
    }
  }, [isAuthenticated, isFetched, savedProgress, hasInitialized]);

  const totalSteps = onboardingSteps.length;
  const step = onboardingSteps[currentStep];
  const isLastStep = currentStep === totalSteps - 1;

  const handleNext = async () => {
    const nextStep = currentStep + 1;
    
    if (isAuthenticated) {
      const isCompleted = nextStep >= totalSteps;
      await saveProgressMutation.mutateAsync({
        currentStep: BigInt(Math.min(nextStep, totalSteps - 1)),
        completed: isCompleted
      });
      
      if (isCompleted) {
        navigate({ to: '/completion' });
        return;
      }
    }
    
    if (nextStep < totalSteps) {
      setCurrentStep(nextStep);
    } else {
      navigate({ to: '/completion' });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (progressLoading && isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 max-w-4xl">
      {/* Progress Indicator */}
      <OnboardingProgressIndicator currentStep={currentStep} totalSteps={totalSteps} />

      {/* Auth Notice */}
      {!isAuthenticated && (
        <div className="mb-8 p-4 bg-accent/10 border border-accent/20 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-foreground">
              <strong>Sign in to save your progress!</strong> You can continue learning without signing in, but your progress won't be saved.
            </p>
          </div>
        </div>
      )}

      {/* Content Card */}
      <div className="bg-card rounded-2xl shadow-medium border border-border p-6 sm:p-8 lg:p-12 mb-8 animate-fade-in">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Step {currentStep + 1} of {totalSteps}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {step.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {step.content}
          </p>
        </div>

        {/* Key Points */}
        <div className="space-y-4 mb-8">
          <h3 className="font-display text-lg font-semibold text-foreground">Key Takeaways:</h3>
          <ul className="space-y-3">
            {step.keyPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Illustration */}
        <div className="mb-8 rounded-xl overflow-hidden bg-muted/30 p-8 flex items-center justify-center">
          <img
            src="/assets/generated/icons-set.dim_512x512.png"
            alt="Learning illustration"
            className="w-32 h-32 object-contain opacity-80"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handleBack}
          disabled={currentStep === 0}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        <button
          onClick={handleNext}
          disabled={saveProgressMutation.isPending}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saveProgressMutation.isPending ? (
            <>
              <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
              <span>Saving...</span>
            </>
          ) : (
            <>
              <span>{isLastStep ? 'Complete' : 'Next'}</span>
              <ChevronRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

