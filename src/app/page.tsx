import Header from '@/components/sparks-safe/header';
import Hero from '@/components/sparks-safe/hero';
import Services from '@/components/sparks-safe/services';
import WhyChooseUs from '@/components/sparks-safe/why-choose-us';
import Testimonials from '@/components/sparks-safe/testimonials';
import DiagnosisTool from '@/components/sparks-safe/diagnosis-tool';
import TechnicianLocator from '@/components/sparks-safe/technician-locator';
import ContactForm from '@/components/sparks-safe/contact-form';
import Footer from '@/components/sparks-safe/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <DiagnosisTool />
        <TechnicianLocator />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
