import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import ResumePage from "./components/ResumePage";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Atmosphere } from "./components/Atmosphere";
import { TerminalCoreScene } from "./components/TerminalCoreScene";
import { ScrollProgress } from "./components/ScrollProgress";
import { SmoothScroll } from "./motion/SmoothScroll";

function App() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-bg text-white selection:bg-accent-dim selection:text-accent">
        <Preloader />
        <Atmosphere />
        <TerminalCoreScene />
        <ScrollProgress />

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
    </SmoothScroll>
  );
}

export default App;
