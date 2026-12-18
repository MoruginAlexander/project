import Hero from '../components/Hero';
import Advantages from '../components/Advantages';
import Process from '../components/Process';
import Pricing from '../components/Pricing';
import Workshops from '../components/Workshops';
import Team from '../components/Team';
import Products from '../components/Products';
import Reviews from '../components/Reviews';
import Partners from '../components/Partners';
import Faq from '../components/Faq';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import MobileMenu from '../components/MobileMenu';

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Advantages />
        <Process />
        <Pricing />
        <Workshops />
        <Team />
        <Products />
        <Reviews />
        <Partners />
        <Faq />
        <ContactSection />
      </main>
      <Footer />
      <MobileMenu />
    </>
  );
}
