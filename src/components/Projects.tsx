import { SectionHeader } from './About';
import { ExternalLink, Github, FolderLock } from 'lucide-react';

type Project = {
  title: string;
  tag: string;
  desc: string;
  stack: string[];
  link?: string;
  repo?: string;
  status: 'live' | 'wip' | 'research';
};

const projects: Project[] = [
  {
    title: 'HoneyMesh',
    tag: 'deception',
    desc: 'A distributed honeypot mesh that deploys fake services across cloud regions, aggregates attacker telemetry, and visualizes TTPs on a live dashboard. Built to study real-world intrusion chains.',
    stack: ['Python', 'FastAPI', 'Elastic', 'Docker', 'AWS'],
    status: 'live',
    repo: 'github.com/amercer/honeymesh',
  },
  {
    title: 'ShellGuard',
    tag: 'defense',
    desc: 'An eBPF-based runtime detector that flags suspicious process behaviors — injection, shell spawning, suspicious syscalls — with sub-millisecond overhead and a Slack alert pipeline.',
    stack: ['Go', 'eBPF', 'libbpf', 'Slack API'],
    status: 'live',
    repo: 'github.com/amercer/shellguard',
  },
  {
    title: 'Ransomware Sandbox',
    tag: 'malware-analysis',
    desc: 'An isolated analysis environment that safely detonates ransomware samples, extracts IOCs, maps encryption behavior, and auto-generates YARA rules from observed artifacts.',
    stack: ['C', 'Python', 'Volatility', 'YARA', 'QEMU'],
    status: 'research',
    repo: 'github.com/amercer/ransom-sandbox',
  },
  {
    title: 'CloudAudit Pro',
    tag: 'cloud-security',
    desc: 'A multi-account AWS audit tool that continuously evaluates IAM policies, S3 exposure, and control-plane posture against CIS benchmarks, producing prioritized remediation reports.',
    stack: ['TypeScript', 'AWS SDK', 'Terraform', 'CIS'],
    status: 'live',
    link: 'cloudaudit.mercsec.io',
  },
  {
    title: 'CTF Framework',
    tag: 'tooling',
    desc: 'A modular CTF challenge framework with auto-spawned Docker instances, per-team isolation, live scoreboard, and a challenge library used by my university\'s security club.',
    stack: ['Node.js', 'Docker', 'Redis', 'WebSockets'],
    status: 'wip',
    repo: 'github.com/amercer/ctf-fw',
  },
  {
    title: 'PhishKit Detector',
    tag: 'threat-intel',
    desc: 'A browser extension + backend that fingerprints known phishing kits from page DOM, blocks live campaigns, and contributes telemetry to a shared community feed.',
    stack: ['Rust', 'WASM', 'TypeScript'],
    status: 'live',
    repo: 'github.com/amercer/phishkit',
  },
];

const statusMap = {
  live: { label: 'LIVE', cls: 'text-cyber-green border-cyber-green/40 bg-cyber-green/5' },
  wip: { label: 'WIP', cls: 'text-cyber-amber border-cyber-amber/40 bg-cyber-amber/5' },
  research: { label: 'RESEARCH', cls: 'text-cyber-blue border-cyber-blue/40 bg-cyber-blue/5' },
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6 border-t border-cyber-border/50">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="03" title="projects" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="group clip-corner bg-cyber-panel border border-cyber-border p-5 flex flex-col animate-fade-up hover:border-cyber-green/40 hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="flex items-center justify-between mb-3">
                <FolderLock className="h-8 w-8 text-cyber-green/70 group-hover:text-cyber-green group-hover:text-glow transition-all" />
                <span className={`font-mono text-[10px] px-2 py-0.5 border ${statusMap[p.status].cls}`}>
                  {statusMap[p.status].label}
                </span>
              </div>
              <div className="font-mono text-xs text-cyber-blue/70 mb-1">#{p.tag}</div>
              <h3 className="font-mono text-lg font-bold text-gray-100 mb-2 group-hover:text-cyber-green transition-colors">
                {p.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5 mt-4 mb-4">
                {p.stack.map((s) => (
                  <span key={s} className="font-mono text-[10px] px-1.5 py-0.5 bg-cyber-bg text-gray-500 border border-cyber-border">
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 pt-3 border-t border-cyber-border font-mono text-xs">
                {p.repo && (
                  <a href={`https://${p.repo}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-gray-400 hover:text-cyber-green transition-colors">
                    <Github className="h-3.5 w-3.5" /> source
                  </a>
                )}
                {p.link && (
                  <a href={`https://${p.link}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-gray-400 hover:text-cyber-blue transition-colors">
                    <ExternalLink className="h-3.5 w-3.5" /> demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
