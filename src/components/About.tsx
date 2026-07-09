import { GraduationCap, MapPin, Mail, Clock } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="01" title="about" />
        <div className="grid md:grid-cols-5 gap-8 mt-10">
          <div className="md:col-span-3 space-y-4 text-gray-300 leading-relaxed animate-fade-up">
            <p>
              I'm a <span className="text-cyber-green">cybersecurity student</span> at
              Northeastern University with a deep obsession for understanding systems at their
              lowest levels. What started as curiosity about how malware hides became a
              drive to defend the systems people rely on every day.
            </p>
            <p>
              My work spans <span className="text-cyber-blue">offensive security</span> —
              red-team simulations, web app pentests, and reverse engineering — as well as{' '}
              <span className="text-cyber-blue">defensive engineering</span>: building
              detection pipelines, hardening cloud infrastructure, and writing tools that
              make secure the default.
            </p>
            <p>
              I believe security is a craft. I treat every box, every binary, and every
              policy like a puzzle worth solving well. I'm currently seeking a 2026
              internship where I can turn that craft into real-world impact.
            </p>
          </div>
          <div className="md:col-span-2 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="clip-corner bg-cyber-panel border border-cyber-border p-6 font-mono text-sm space-y-4 box-glow-blue">
              <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">// profile</div>
              <Row icon={<GraduationCap className="h-4 w-4" />} label="Education" value="B.S. Cybersecurity · 2027" />
              <Row icon={<MapPin className="h-4 w-4" />} label="Location" value="Boston, MA" />
              <Row icon={<Mail className="h-4 w-4" />} label="Email" value="alex@mercsec.io" />
              <Row icon={<Clock className="h-4 w-4" />} label="Status" value="Open to internships" />
              <div className="pt-3 border-t border-cyber-border flex flex-wrap gap-2">
                {['OSCP', 'eJPT', 'THM Top 1%'].map((t) => (
                  <span key={t} className="text-xs px-2 py-1 bg-cyber-green/10 text-cyber-green border border-cyber-green/20">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-cyber-green/70 mt-0.5">{icon}</span>
      <div>
        <div className="text-gray-500 text-xs">{label}</div>
        <div className="text-gray-200">{value}</div>
      </div>
    </div>
  );
}

export function SectionHeader({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-mono text-cyber-green/60 text-sm">{index}</span>
      <h2 className="font-mono text-2xl sm:text-3xl font-bold text-gray-100">
        <span className="text-cyber-green">$</span> {title}
      </h2>
      <span className="flex-1 h-px bg-gradient-to-r from-cyber-border to-transparent" />
    </div>
  );
}
