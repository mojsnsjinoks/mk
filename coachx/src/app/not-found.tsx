import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="text-center space-y-8 max-w-lg animate-fade-in">
        <div className="relative">
          <h1 className="text-[120px] sm:text-[180px] font-extrabold font-[family-name:var(--font-outfit)] leading-none gradient-text opacity-80">
            404
          </h1>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white font-[family-name:var(--font-outfit)]">Page Not Found</h2>
          <p className="text-slate-400 text-sm">The page you're looking for doesn't exist or has been moved.</p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
