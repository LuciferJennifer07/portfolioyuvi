import MatrixRain from './MatrixRain';
import TerminalHero from './TerminalHero';
import { ShieldCheck, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg">
      <div className="absolute inset-0 radial-fade">
        <MatrixRain />
      </div>
      {/* scan line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyber-green/40 to-transparent animate-scan-line pointer-events-none" />

      <div className="relative z-10 px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 font-mono text-xs text-cyber-green border border-cyber-green/30 bg-cyber-green/5 clip-corner animate-fade-in">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>status: available for internships</span>
        </div>
        <h1 className="font-mono text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight animate-fade-up">
          <span className="text-gray-100">Yuvraj</span>{' '}
          <span className="text-cyber-green text-glow">Tyagi</span>
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-gray-400 font-mono animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <span className="text-cyber-blue">&gt;</span> Cybersecurity Student &amp; Security Researcher
        </p>
        <p className="mt-3 max-w-xl mx-auto text-gray-500 text-sm sm:text-base animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Breaking things to learn how they work — then making them harder to break.
          Specializing in offensive security, malware analysis, and cloud defense.
        </p>

        <div className="mt-10 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <TerminalHero />
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-gray-500 hover:text-cyber-green transition-colors animate-float"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  );
}
