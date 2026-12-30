import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
      <p className="font-mono text-xs text-primary mb-5">404</p>
      <h1 className="font-display text-4xl md:text-6xl font-extrabold text-foreground tracking-tight leading-none mb-4">
        Page not <span className="text-primary">found</span>
      </h1>
      <p className="text-muted-foreground text-base md:text-lg max-w-xl leading-relaxed mb-10">
        This page doesn't exist or has moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center gap-2 px-6 min-h-12 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity duration-200"
      >
        Back to home
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
