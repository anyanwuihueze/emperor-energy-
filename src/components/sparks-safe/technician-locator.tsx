"use client";

import { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, InfoWindow, Pin } from '@vis.gl/react-google-maps';
import { technicians as initialTechnicians, type Technician } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { User, Zap } from 'lucide-react';

export default function TechnicianLocator() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [technicians, setTechnicians] = useState<Technician[]>(initialTechnicians);
  const [selectedTechnician, setSelectedTechnician] = useState<Technician | null>(null);

  const center = { lat: 34.0522, lng: -118.2437 };

  if (!apiKey) {
    return (
      <section id="locator" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Find a Technician Near You</h2>
            <p className="mt-4 p-4 bg-destructive/10 text-destructive rounded-md">
                Google Maps API key is not configured. Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your environment variables to use this feature.
            </p>
        </div>
      </section>
    );
  }

  const handleAvailabilityChange = (checked: boolean) => {
    // This is a mock implementation to demonstrate the feature
    setTechnicians(prev => prev.map(t => t.id === 1 ? { ...t, available: checked } : t));
  };

  return (
    <section id="locator" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Find a Technician Near You</h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Our certified technicians are ready to help. See who's available in your area.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Card className="overflow-hidden">
                    <div className="aspect-video w-full">
                        <APIProvider apiKey={apiKey}>
                            <Map
                            defaultCenter={center}
                            defaultZoom={12}
                            mapId="sparks_safe_map"
                            gestureHandling={'greedy'}
                            disableDefaultUI={true}
                            >
                            {technicians.map((tech) => (
                                <AdvancedMarker
                                key={tech.id}
                                position={tech.position}
                                onClick={() => setSelectedTechnician(tech)}
                                >
                                <Pin
                                    background={tech.available ? 'hsl(var(--primary))' : 'hsl(var(--muted))'}
                                    borderColor={tech.available ? 'hsl(var(--primary))' : 'hsl(var(--muted))'}
                                    glyphColor={'hsl(var(--primary-foreground))'}
                                >
                                  <Zap />
                                </Pin>
                                </AdvancedMarker>
                            ))}
                            {selectedTechnician && (
                                <InfoWindow
                                position={selectedTechnician.position}
                                onCloseClick={() => setSelectedTechnician(null)}
                                >
                                <div className='p-2'>
                                    <h3 className="font-bold flex items-center gap-2"><User size={16}/> {selectedTechnician.name}</h3>
                                    <Badge variant={selectedTechnician.available ? 'default' : 'secondary'} className="mt-2">
                                        {selectedTechnician.available ? 'Available' : 'Unavailable'}
                                    </Badge>
                                </div>
                                </InfoWindow>
                            )}
                            </Map>
                        </APIProvider>
                    </div>
                </Card>
            </div>
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Technician Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <p className="font-semibold">{technicians[0].name} (Demo)</p>
                            <div className="flex items-center space-x-2 mt-2">
                                <Switch 
                                    id="availability-toggle" 
                                    checked={technicians.find(t => t.id === 1)?.available}
                                    onCheckedChange={handleAvailabilityChange}
                                />
                                <Label htmlFor="availability-toggle">
                                    {technicians.find(t => t.id === 1)?.available ? 'Available' : 'Unavailable'}
                                </Label>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">Toggle your availability. Other users will see your status update on the map in real-time.</p>
                        </div>
                        
                        <div className="space-y-2">
                            <h4 className="font-semibold">Map Legend</h4>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded-full bg-primary" />
                                <span className="text-sm">Available Technician</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded-full bg-muted" />
                                <span className="text-sm">Unavailable Technician</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </section>
  );
}
