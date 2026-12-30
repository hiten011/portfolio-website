import { useEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import Experience from "@/pages/Experience";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Resume from "@/pages/Resume";
import NotFound from "@/pages/not-found";
import { personalInfo } from "./constants/data";
import { notFoundTitle, pageMeta } from "./constants/seo";

function PageEffects() {
  const [location] = useLocation();

  const isBackOrForward = useRef(false);

  useEffect(() => {
    const onPopState = () => { isBackOrForward.current = true; };
    window.addEventListener("popstate", onPopState, true);
    return () => window.removeEventListener("popstate", onPopState, true);
  }, []);

  useEffect(() => {
    document.title = pageMeta[location]?.title ?? notFoundTitle;
    // Links open the new page at the top; back and forward keep the browser's own scroll position.
    if (!isBackOrForward.current) window.scrollTo(0, 0);
    isBackOrForward.current = false;
  }, [location]);

  return null;
}

function Router() {

  function RedirectToResume() {
    window.open(personalInfo.resumeUrl, "_blank");
    const [, setLocation] = useLocation();
    setLocation("/");
    return null;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <PageEffects />
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/projects" component={Projects} />
          <Route path="/experience" component={Experience} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/resume" component={RedirectToResume} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <MotionConfig reducedMotion="user">
            <Router />
          </MotionConfig>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
