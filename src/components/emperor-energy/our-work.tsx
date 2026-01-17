import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const workImages = [
  {
    id: 'work-generator-repair',
    title: 'Generator Repair',
  },
  {
    id: 'work-ac-repair',
    title: 'AC Unit Repair',
  },
  {
    id: 'work-fridge-repair',
    title: 'Refrigerator Repair',
  },
  {
    id: 'work-solar-installation',
    title: 'Solar Installation',
  },
];

export default function OurWork() {
  return (
    <section id="our-work" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Work in Action</h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse into the quality and range of our repair services.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {workImages.map((work) => {
            const image = PlaceHolderImages.find(p => p.id === work.id);
            return (
              <Card key={work.id} className="overflow-hidden group">
                <CardContent className="p-0">
                  <div className="relative aspect-[4/3]">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <h3 className="absolute bottom-4 left-4 font-headline text-2xl font-bold text-white">
                      {work.title}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
