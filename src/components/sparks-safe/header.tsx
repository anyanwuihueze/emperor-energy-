import { Zap } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Zap className="h-6 w-6 text-primary" />
          <span className="font-headline font-bold text-lg">SparkSafe</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="#services"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Services
          </Link>
          <Link
            href="#diagnose"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Diagnose
          </Link>
          <Link
            href="#locator"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Find a Tech
          </Link>
          <Link
            href="#contact"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
