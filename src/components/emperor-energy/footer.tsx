import { Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="font-headline font-bold text-xl">Emperor Energy Solutions</p>
            <p className="text-sm text-primary-foreground/80">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              <a href="tel:+2347064372055" className="hover:underline text-sm">+234 706 437 2055</a>
            </div>
            <div className="flex items-center gap-2 text-center sm:text-left">
              <MapPin className="h-5 w-5 flex-shrink-0" />
              <p className="text-sm">No.1 Kekereh busstop, Eti-Osa, Lekki 105102, Lagos</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
