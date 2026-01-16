import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Clock, Users, Shield } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Certified Experts',
    description: 'Our technicians are fully licensed, insured, and trained to handle any issue with professionalism.',
  },
  {
    icon: Clock,
    title: '24/7 Emergency Service',
    description: 'We know problems don\'t wait. That\'s why we\'re available around the clock to ensure your safety and comfort.',
  },
  {
    icon: Shield,
    title: 'Upfront & Fair Pricing',
    description: 'No hidden fees. We provide transparent quotes before any work begins, so you know exactly what to expect.',
  },
  {
    icon: Users,
    title: 'Customer Satisfaction',
    description: 'Your satisfaction is our top priority. We stand by the quality of our work and aim to exceed your expectations.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Why Choose SparkSafe?</h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            We are dedicated to providing you with reliable, fast, and top-quality service.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center bg-card">
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
