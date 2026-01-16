import { AirVent, CircuitBoard, Wrench, ShieldCheck, type LucideIcon } from 'lucide-react';

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: 'ac-repair',
    title: 'AC Repair',
    description: 'Fast and reliable air conditioning repair to keep you cool.',
    icon: Wrench,
  },
  {
    id: 'ac-installation',
    title: 'AC Installation',
    description: 'Professional installation of all major AC unit brands.',
    icon: AirVent,
  },
  {
    id: 'electrical-wiring',
    title: 'Electrical Wiring',
    description: 'Safe and certified residential and commercial wiring.',
    icon: CircuitBoard,
  },
  {
    id: 'safety-inspection',
    title: 'Safety Inspection',
    description: 'Comprehensive electrical safety inspections for your peace of mind.',
    icon: ShieldCheck,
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
