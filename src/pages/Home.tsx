import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Atom, Users } from "lucide-react";
import Footer from "@/components/ui/Footer";
import { useEffect, useState } from "react";
import ScrollToTop from "@/components/ui/ScrollToTop";

const Home = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Scroll progress indicator
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen quantum-bg relative overflow-hidden">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-50">
        <div 
          className="h-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      
      {/* Subtle starfield overlay (pure CSS) */}
      <div className="starfield" />

      <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/8 border border-primary/20 rounded-full text-sm text-primary">
            <Atom className="w-4 h-4 spin-logo" />
            <span className="font-semibold neon-text">Quantum Cryptography Simulator</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold gradient-text leading-tight">
            BB84 Protocol
            <br />
            <span className="text-4xl md:text-6xl gradient-text">3D Simulator</span>
          </h1>

          <p className="text-xl text-white/85 max-w-2xl mx-auto">
            Experience quantum key distribution in an interactive 3D environment. 
            Watch photons travel through space, see basis matching in real-time, 
            and understand the foundation of quantum-safe communication.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link to="/simulation">
              <Button 
                size="lg" 
                className="bg-gradient-quantum hover:shadow-glow-primary transition-all duration-300 group glow-primary"
              >
                Start 3D Simulation
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <a href="team.html">
              <Button 
                size="lg" 
                variant="outline"
                className="border-accent/30 hover:bg-accent/10 hover:border-accent/50 hover:text-white group"
              >
                <Users className="mr-2 w-5 h-5" />
                Meet the Team
              </Button>
            </a>
          </div>
        </div>
      </div>
      <ScrollToTop />
      <Footer />
    </div>
  );
};

export default Home;