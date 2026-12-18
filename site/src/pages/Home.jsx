import Hero from '../components/Hero';
import Advantages from '../components/Advantages';
import Support from '../components/Support';
import Expertise from '../components/Expertise';
import Tariffs from '../components/Tariffs';
import DevTasks from '../components/DevTasks';
import Team from '../components/Team';
import Cases from '../components/Cases';
import Reviews from '../components/Reviews';
import Clients from '../components/Clients';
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
        <div className="support-expertise">
          <Support />
          <Expertise />
        </div>
        <Tariffs />
        <DevTasks />
        <Team />
        <Cases />
        <Reviews />
        <Clients />
        <Faq />
        <ContactSection />
      </main>
      <Footer />
      <MobileMenu />
    </>
  );
}
