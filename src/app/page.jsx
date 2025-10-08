import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Vision from "./components/Visions.jsx";
import About from "./components/About.jsx";
import Beliefs from "./components/Beliefs.jsx";
import Testimonies from "./components/Testimonies.jsx";
import ContactSection from "./components/Contact.jsx"; // ⬅ explicit file + alias
import Footer from "./components/Footer.jsx";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <section id="vision"><Vision /></section>
      <section id="acerca"><About /></section>
      <section id="creencias"><Beliefs /></section>
      <section id="testimonios"><Testimonies /></section>
      <section id="contacto"><ContactSection /></section> {/* ⬅ use alias */}
      <Footer />
    </main>
  );
}

