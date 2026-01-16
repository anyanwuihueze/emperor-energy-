import Header from '@/components/sparks-safe/header';
import Hero from '@/components/sparks-safe/hero';
import Services from '@/components/sparks-safe/services';
import DiagnosisTool from '@/components/sparks-safe/diagnosis-tool';
import TechnicianLocator from '@/components/sparks-safe/technician-locator';
import ContactForm from '@/components/sparks-safe/contact-form';
import Footer from '@/components/sparks-safe/footer';
import { services } from '@/lib/data';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <DiagnosisTool />
        <TechnicianLocator />
        <ContactForm services={services} />
      </main>
      <Footer />
    </div>
  );
}
