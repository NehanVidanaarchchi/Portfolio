import "./App.css";
import Navbar from "./componets/Navbar/Navbar";
import Hero from "./componets/Hero/Hero";
import TrustBar from "./componets/TrustBar/TrustBar";
import About from "./componets/About/About";
import Skills from "./componets/Skills/Skills";
import Services from "./componets/Services/Services";
import Projects from "./componets/Projects/Projects";
import Experience from "./componets/Experience/Experience";
import Testimonials from "./componets/Testimonials/Testimonials";
import Contact from "./componets/Contact/Contact";
import Footer from "./componets/Footer/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
