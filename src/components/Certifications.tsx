import { SectionHeader } from './About';
import { Award, BadgeCheck, ExternalLink } from 'lucide-react';

type Cert = {
  name: string;
  issuer: string;
  date: string;
  cred: string;
};

const certs: Cert[] = [
  { name: 'OSCP', issuer: 'OffSec', date: '2025', cred: 'OS-SEC-1024' },
  { name: 'eJPT', issuer: 'INE', date: '2024', cred: 'INE-eJPT-5521' },
  { name: 'CompTIA Security+', issuer: 'CompTIA', date: '2024', cred: 'SY0-701-883' },
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon', date: '2024', cred: 'AWS-CCP-7741' },
  { name: 'Google Cybersecurity Cert', issuer: 'Google', date: '2023', cred: 'GCERT-3309' },
  { name: 'TryHackMe Top 1%', issuer: 'TryHackMe', date: '2025', cred: 'THM-T1' },
];

export default function Certifications() {
  return (
    <section id="certs" className="relative py-24 px-6 border-t border-cyber-border/50">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="04" title="certs" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {certs.map((c, i) => (
            <div
              key={c.name}
              className="group clip-corner bg-cyber-panel border border-cyber-border p-5 flex items-start gap-4 animate-fade-up hover:border-cyber-green/40 transition-colors"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className="shrink-0">
                <Award className="h-9 w-9 text-cyber-green/70 group-hover:text-cyber-green group-hover:text-glow transition-all" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-mono font-bold text-gray-100 group-hover:text-cyber-green transition-colors truncate">
                    {c.name}
                  </h3>
                  <BadgeCheck className="h-3.5 w-3.5 text-cyber-blue shrink-0" />
                </div>
                <div className="text-sm text-gray-400 mt-0.5">{c.issuer}</div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-cyber-border">
                  <span className="font-mono text-xs text-gray-500">ID: {c.cred}</span>
                  <span className="font-mono text-xs text-cyber-green/70">{c.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
