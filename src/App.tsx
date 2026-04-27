import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Rooms from './components/sections/Rooms';
import Services from './components/sections/Services';
import Videos from './components/sections/Videos';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen text-right">
      <Navbar />
      <main>
        <Hero />
        <Rooms />
        <Services />
        <Videos />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

