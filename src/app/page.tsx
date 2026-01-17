import Header from '@/components/emperor-energy/header';
import Hero from '@/components/emperor-energy/hero';
import Services from '@/components/emperor-energy/services';
import OurWork from '@/components/emperor-energy/our-work';
import Testimonials from '@/components/emperor-energy/testimonials';
import DiagnosisTool from '@/components/emperor-energy/diagnosis-tool';
import ContactForm from '@/components/emperor-energy/contact-form';
import Footer from '@/components/emperor-energy/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <OurWork />
        <Testimonials />
        <DiagnosisTool />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
