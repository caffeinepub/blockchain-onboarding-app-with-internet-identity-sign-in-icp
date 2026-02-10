import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import OnboardingPage from './features/onboarding/OnboardingPage';
import CompletionPage from './features/onboarding/CompletionPage';
import QuizPage from './features/quiz/QuizPage';
import QuizResultsPage from './features/quiz/QuizResultsPage';
import GlossaryPage from './features/glossary/GlossaryPage';
import GuestbookPage from './features/guestbook/GuestbookPage';
import MyProfilePage from './features/profile/MyProfilePage';

const rootRoute = createRootRoute({
  component: () => {
    return (
      <AppLayout>
        <Outlet />
      </AppLayout>
    );
  }
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage
});

const onboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/onboarding',
  component: OnboardingPage
});

const completionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/completion',
  component: CompletionPage
});

const quizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/quiz',
  component: QuizPage
});

const quizResultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/quiz/results',
  component: QuizResultsPage
});

const glossaryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/glossary',
  component: GlossaryPage
});

const guestbookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/guestbook',
  component: GuestbookPage
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: MyProfilePage
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  onboardingRoute,
  completionRoute,
  quizRoute,
  quizResultsRoute,
  glossaryRoute,
  guestbookRoute,
  profileRoute
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
