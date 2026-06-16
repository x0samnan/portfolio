import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import ResumePage from "./components/ResumePage";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Atmosphere } from "./components/Atmosphere";

function App() {
  return (
    <div className="relative min-h-screen bg-bg text-white selection:bg-accent-dim selection:text-accent">
      <Atmosphere />

      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <ResumePage />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
