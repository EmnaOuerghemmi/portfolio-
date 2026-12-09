import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Assistant from "./components/Assistant";
import { Toaster } from "./components/ui/toaster";
import { ThemeProvider } from "./hooks/useTheme";

const Index = () => {
  return (
    <ThemeProvider>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn-ink btn-sm"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main className="min-h-screen overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Assistant />
      <Toaster />
    </ThemeProvider>
  );
};

export default Index;
