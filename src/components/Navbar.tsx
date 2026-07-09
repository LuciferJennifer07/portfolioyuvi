import { useEffect, useState } from 'react';
import { Shield, Menu, X } from 'lucide-react';

const links = [
  { href: '#about', label: 'about' },
  { href: '#skills', label: 'skills' },
  { href: '#projects', label: 'projects' },
  { href: '#certs', label: 'certs' },
  { href: '#contact', label: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cyber-bg/85 backdrop-blur-md border-b border-cyber-border'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-mono font-bold tracking-tight">
          <Shield className="h-5 w-5 text-cyber-green text-glow" />
          <span className="text-gray-100">alex<span className="text-cyber-green">.</span>mercsec</span>
        </a>
        <ul className="hidden md:flex items-center gap-1 font-mono text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3 py-2 text-gray-400 hover:text-cyber-green transition-colors relative group"
              >
                <span className="text-cyber-green/50 mr-0.5">/</span>{l.label}
                <span className="absolute inset-x-3 bottom-1 h-px bg-cyber-green scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-mono text-cyber-green border border-cyber-green/40 hover:bg-cyber-green/10 hover:box-glow transition-all clip-corner"
        >
          ./hire_me
        </a>
        <button
          className="md:hidden text-gray-300 p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-cyber-panel/95 backdrop-blur border-b border-cyber-border animate-fade-in">
          <ul className="px-5 py-4 space-y-1 font-mono">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-gray-300 hover:text-cyber-green transition-colors"
                >
                  <span className="text-cyber-green/50 mr-1">/</span>{l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
