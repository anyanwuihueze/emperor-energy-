import { AirVent, CircuitBoard, Wrench, Snowflake, Sun, type LucideIcon } from 'lucide-react';

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: 'generator-repair',
    title: 'Generator Repair',
    description: 'Reliable repair and maintenance for all major generator brands.',
    icon: Wrench,
  },
  {
    id: 'ac-repair',
    title: 'AC Repair & Installation',
    description: 'Expert installation and repair of split and window AC units.',
    icon: AirVent,
  },
  {
    id: 'refrigerator-repair',
    title: 'Refrigerator Repair',
    description: 'Fast and effective repairs for domestic and commercial fridges.',
    icon: Snowflake,
  },
  {
    id: 'electrical-services',
    title: 'Electrical Services',
    description: 'Safe and certified wiring, fixture installation, and fault finding.',
    icon: CircuitBoard,
  },
  {
    id: 'solar-installation',
    title: 'Solar Installation',
    description: 'Professional installation of solar panels for sustainable energy.',
    icon: Sun,
  },
];

export type Technician = {
  id: number;
  name: string;
  position: { lat: number; lng: number };
  available: boolean;
};

export const technicians: Technician[] = [
  {
    id: 1,
    name: 'John Doe',
    position: { lat: 34.0522, lng: -118.2437 },
    available: true,
  },
  {
    id: 2,
    name: 'Jane Smith',
    position: { lat: 34.0622, lng: -118.2537 },
    available: false,
  },
  {
    id: 3,
    name: 'Mike Johnson',
    position: { lat: 34.0422, lng: -118.2337 },
    available: true,
  },
  {
    id: 4,
    name: 'Sarah Williams',
    position: { lat: 34.055, lng: -118.26 },
    available: true,
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  title: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote: "Emperor Energy's technician was incredibly professional and fixed my generator in no time. I was impressed by their efficiency and fair pricing. Highly recommended!",
    name: 'Funke Akindele',
    title: 'Homeowner, Lekki',
  },
  {
    id: 'testimonial-2',
    quote: "I had a complex electrical issue at my office that other companies couldn't solve. The team at Emperor Energy diagnosed and repaired it flawlessly. Their expertise is unmatched.",
    name: 'Emeka Okafor',
    title: 'Business Owner, Ikeja',
  },
  {
    id: 'testimonial-3',
    quote: 'The AI diagnosis tool was surprisingly accurate! It helped me understand the problem with my AC before the technician even arrived. A very modern and helpful service.',
    name: 'Halima Abubakar',
    title: 'Facility Manager, VI',
  },
];
