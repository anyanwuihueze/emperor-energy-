"use client";

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AirVent, Wrench, Sun } from 'lucide-react';

const serviceBubbles = [
    { icon: AirVent, label: 'AC Repair' },
    { icon: Wrench, label: 'Generator Repair' },
    { icon: Sun, label: 'Solar Installation' },
];

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  return (
    <section className="relative w-full h-[70vh] md:h-[90vh]">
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
      
      <div className="relative container mx-auto h-full flex flex-col justify-end pt-24 pb-16 md:pb-24 text-white">
        <div>
            <div className="flex flex-wrap gap-4 mb-6">
                {serviceBubbles.map((bubble, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-3 bg-black/40 backdrop-blur-sm border border-white/20 rounded-full py-2 px-4 shadow-lg"
                      style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.1 + 0.2}s forwards`, opacity: 0 }}
                    >
                        <div className="bg-white/10 p-2 rounded-full">
                            <bubble.icon className="h-5 w-5 text-accent" />
                        </div>
                        <span className="font-semibold text-base">{bubble.label}</span>
                    </div>
                ))}
            </div>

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
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                <Link href="#diagnose">Diagnose an Issue</Link>
            </Button>
            </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
