import { Hero } from '../components/Hero/Hero';
import { About } from '../components/About/About';
import { Experience } from '../components/Experience/Experience';
import { Collection } from '../components/Collection/Collection';
import { Footer } from '../components/Footer/Footer';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Collection />
      <Footer />
    </main>
  );
}
