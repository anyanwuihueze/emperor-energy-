import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { testimonials } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">What Our Customers Say</h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from satisfied clients who trust Emperor Energy Solutions.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const avatarImage = PlaceHolderImages.find(p => p.id === testimonial.avatarImageId);
              return (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="flex flex-col justify-between h-full">
                    <CardContent className="pt-6">
                      <div className="flex space-x-1 text-accent mb-4">
                        {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                      </div>
                      <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                    </CardContent>
                    <CardHeader className="flex-row items-center gap-4">
                      {avatarImage && (
                        <Image
                          src={avatarImage.imageUrl}
                          alt={`Avatar of ${testimonial.name}`}
                          width={56}
                          height={56}
                          className="rounded-full object-cover aspect-square"
                          data-ai-hint={avatarImage.imageHint}
                        />
                      )}
                      <div>
                        <CardTitle className="text-base font-bold">{testimonial.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </CardHeader>
                  </Card>
                </div>
              </CarouselItem>
            )})}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
