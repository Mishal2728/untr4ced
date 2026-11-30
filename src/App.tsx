import { lazy, Suspense, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch } from 'wouter';

import { LanguageProvider } from './context/LanguageContext';
import { BootSequence } from './components/BootSequence';
import { Terminal } from './components/Terminal';
import { CommandPalette } from './components/CommandPalette';
import { PageTransition } from './components/PageTransition';
import { SmoothScroll } from './components/SmoothScroll';
import { RouteMeta } from './components/RouteMeta';
import Home from './pages/Home';
import { Footer } from './pages/Footer';

// Home ships in the main bundle (it's the landing page); every other page is
// its own chunk, fetched on first visit — or earlier, while the browser is idle.
const loadApplicant = () => import('./pages/Applicant');
const loadPricing = () => import('./pages/Pricing');
const loadServices = () => import('./pages/Services');
const loadContact = () => import('./pages/Contact');
const loadLegal = () => import('./pages/Legal');
const loadNotFound = () => import('./pages/NotFound');

const Applicant = lazy(loadApplicant);
const Pricing = lazy(loadPricing);
const Services = lazy(loadServices);
const Contact = lazy(loadContact);
const Terms = lazy(() => loadLegal().then((m) => ({ default: m.Terms })));
const Privacy = lazy(() => loadLegal().then((m) => ({ default: m.Privacy })));
const NotFound = lazy(loadNotFound);

const queryClient = new QueryClient();

function usePrefetchRoutes() {
  useEffect(() => {
    const warm = () => { void loadPricing(); void loadServices(); void loadContact(); };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) { w.requestIdleCallback(warm, { timeout: 4000 }); return undefined; }
    const t = window.setTimeout(warm, 2500);
    return () => window.clearTimeout(t);
  }, []);
}

function Router() {
  usePrefetchRoutes();
  return (
    <Suspense fallback={<main className="min-h-screen" aria-busy="true" />}>
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/apply" component={Applicant} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/services" component={Services} />
      <Route path="/contact" component={Contact} />
      <Route path="/terms" component={Terms} />
      <Route path="/privacy" component={Privacy} />
      <Route component={NotFound} />
    </Switch>
    </Suspense>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <RouteMeta />
        <SmoothScroll />
        <BootSequence />
        <div className="flex min-h-screen flex-col justify-between">
          <Router />
          <Footer />
        </div>
        <Terminal />
        <CommandPalette />
        <PageTransition />
      </LanguageProvider>
    </QueryClientProvider>
  );
}

