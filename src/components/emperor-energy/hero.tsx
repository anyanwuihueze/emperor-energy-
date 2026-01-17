
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh]">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="relative container mx-auto flex h-full flex-col items-start justify-end pb-16 md:pb-24 text-white">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold max-w-4xl tracking-tight">
          Expert AC & Electrical Services,
          <span className="text-accent"> Right When You Need Them.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200">
          Reliable, certified, and ready to solve your issues. Get an instant diagnosis or schedule a service today.
        </p>
        <div className="mt-8 flex gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#contact">Schedule a Service</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-primary">
            <Link href="#diagnose">Diagnose an Issue</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
