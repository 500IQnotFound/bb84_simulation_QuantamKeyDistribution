import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import { SimulationProvider } from "./contexts/SimulationContext";
import Starfield from "@/components/ui/Starfield";
import LoadingScreen from "@/components/ui/LoadingScreen";
import KeyboardShortcuts from "@/components/ui/KeyboardShortcuts";
import { useState, useEffect, lazy, Suspense } from "react";

// Lazy load only the pages we actually need!
const Home = lazy(() => import("./pages/Home"));
const Simulation = lazy(() => import("./pages/Simulation"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {/* AuthProvider has been completely removed to fix the getSession crash! */}
        <SimulationProvider>
          <Toaster />
          {/* global SPA starfield overlay (behind content) */}
          <Starfield />
          <Sonner />
          <KeyboardShortcuts />
          <HashRouter>
            <Suspense fallback={<LoadingScreen />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/simulation" element={<Simulation />} />
                {/* Catch-all route for 404s */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </HashRouter>
        </SimulationProvider>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;