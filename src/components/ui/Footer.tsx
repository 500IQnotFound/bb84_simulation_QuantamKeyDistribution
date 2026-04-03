const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-border/50 bg-background/80 backdrop-blur-sm mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          
          {/* This is the only thing left in the footer! */}
          <p className="text-sm text-muted-foreground/70 text-center">
            © {new Date().getFullYear()} BB84 Quantum Simulator. Created by U Naren, Aakash Varunraj, Akshyan, Pragatish, Jeeval MJS, and Niranjan.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;