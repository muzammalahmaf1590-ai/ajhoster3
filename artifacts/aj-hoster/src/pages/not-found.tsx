import { Link } from "wouter";
import { ServerOff } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-32 px-4">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-card border border-border rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
            <ServerOff className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-6xl font-display font-bold text-white mb-4">404</h1>
          <h2 className="text-2xl font-bold text-white mb-4">Page Not Found</h2>
          <p className="text-muted-foreground mb-8">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Link 
            href="/"
            className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-primary/25"
          >
            Return Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
