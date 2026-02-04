import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Inventory from '@/components/Inventory';
import About from '@/components/About';
import SellYourCar from '@/components/SellYourCar';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Inventory />
        <About />
        <SellYourCar />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
