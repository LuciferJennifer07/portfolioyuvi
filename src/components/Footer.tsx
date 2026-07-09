import { Shield, Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-cyber-border py-10 px-6">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 font-mono text-sm text-gray-500">
          <Shield className="h-4 w-4 text-cyber-green/60" />
          <span>alex.mercsec &copy; 2026</span>
          <span className="text-cyber-green/40">·</span>
          <span>built secure by design</span>
        </div>
        <div className="flex items-center gap-5">
          {[
            { Icon: Github, href: 'https://github.com/amercer', label: 'GitHub' },
            { Icon: Linkedin, href: 'https://linkedin.com/in/amercer', label: 'LinkedIn' },
            { Icon: Twitter, href: 'https://twitter.com/amercer', label: 'Twitter' },
            { Icon: Mail, href: 'mailto:alex@mercsec.io', label: 'Email' },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="text-gray-500 hover:text-cyber-green hover:text-glow transition-all"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
