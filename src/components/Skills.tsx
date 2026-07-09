import { SectionHeader } from './About';
import {
  Bug, Skull, Cloud, Network, Code2, Lock, Terminal, Fingerprint, Radar,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Skill = { name: string; level: number; icon: LucideIcon };

const groups: { heading: string; skills: Skill[] }[] = [
  {
    heading: 'Offensive',
    skills: [
      { name: 'Penetration Testing', level: 90, icon: Bug },
      { name: 'Reverse Engineering', level: 80, icon: Skull },
      { name: 'Web App Exploitation', level: 85, icon: Terminal },
    ],
  },
  {
    heading: 'Defensive',
    skills: [
      { name: 'Cloud Security (AWS/Azure)', level: 82, icon: Cloud },
      { name: 'Network Defense', level: 78, icon: Network },
      { name: 'Threat Detection', level: 75, icon: Radar },
    ],
  },
  {
    heading: 'Engineering',
    skills: [
      { name: 'Python / Bash', level: 92, icon: Code2 },
      { name: 'C / Assembly', level: 72, icon: Terminal },
      { name: 'Cryptography', level: 70, icon: Lock },
    ],
  },
];

const tools = ['Burp Suite', 'Metasploit', 'Ghidra', 'Wireshark', 'Nmap', 'John', 'Hashcat', 'Volatility', 'Splunk', 'Ansible', 'Docker', 'Terraform'];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6 border-t border-cyber-border/50">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="02" title="skills" />
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {groups.map((g, gi) => (
            <div
              key={g.heading}
              className="clip-corner bg-cyber-panel border border-cyber-border p-6 animate-fade-up hover:border-cyber-green/40 transition-colors"
              style={{ animationDelay: `${gi * 0.1}s` }}
            >
              <h3 className="font-mono text-cyber-green text-glow mb-5 flex items-center gap-2">
                <Fingerprint className="h-4 w-4" /> {g.heading}
              </h3>
              <div className="space-y-5">
                {g.skills.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="flex items-center gap-2 text-sm text-gray-300">
                        <s.icon className="h-4 w-4 text-cyber-blue/70" />
                        {s.name}
                      </span>
                      <span className="font-mono text-xs text-gray-500">{s.level}%</span>
                    </div>
                    <div className="h-1.5 bg-cyber-bg rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyber-green-dim to-cyber-green rounded-full transition-all duration-1000"
                        style={{ width: `${s.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 animate-fade-up">
          <div className="font-mono text-xs text-gray-500 uppercase tracking-widest mb-3">// toolbox</div>
          <div className="flex flex-wrap gap-2.5">
            {tools.map((t) => (
              <span
                key={t}
                className="font-mono text-sm px-3 py-1.5 bg-cyber-bg border border-cyber-border text-gray-400 hover:text-cyber-green hover:border-cyber-green/40 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
