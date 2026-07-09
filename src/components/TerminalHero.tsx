import { useEffect, useState } from 'react';
import { Terminal, Cpu, Wifi } from 'lucide-react';

const lines = [
  { prompt: '$', text: 'whoami', out: 'Yuvraj Tyagi' },
  { prompt: '$', text: 'cat identity.json', out: '{ "role": "Security Researcher", "status": "available" }' },
  { prompt: '$', text: 'cat skills.txt', out: 'Pentesting · Reverse Eng · Network Sec · Cloud Defense' },
  { prompt: '$', text: './connect', out: 'Secure channel established. Welcome.' },
];

export default function TerminalHero() {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (visibleLines >= lines.length) {
      setDone(true);
      return;
    }
    const current = lines[visibleLines].text;
    if (typed.length < current.length) {
      const t = setTimeout(() => setTyped(current.slice(0, typed.length + 1)), 45);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setTyped('');
      setVisibleLines((v) => v + 1);
    }, 420);
    return () => clearTimeout(t);
  }, [typed, visibleLines]);

  return (
    <div className="w-full max-w-2xl mx-auto font-mono text-sm sm:text-base">
      <div className="clip-corner bg-cyber-panel/90 backdrop-blur border border-cyber-border box-glow">
        {/* title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-cyber-border bg-black/40">
          <span className="h-3 w-3 rounded-full bg-cyber-danger/80" />
          <span className="h-3 w-3 rounded-full bg-cyber-amber/80" />
          <span className="h-3 w-3 rounded-full bg-cyber-green/80" />
          <span className="ml-2 text-xs text-gray-500">yuvrajtyagi: ~/portfolio</span>
          <Terminal className="ml-auto h-4 w-4 text-cyber-green/70" />
        </div>
        {/* body */}
        <div className="p-4 sm:p-5 min-h-[210px] space-y-2">
          {lines.slice(0, visibleLines).map((l, i) => (
            <div key={i} className="animate-fade-in">
              <div className="flex gap-2">
                <span className="text-cyber-green text-glow">{l.prompt}</span>
                <span className="text-gray-200">{l.text}</span>
              </div>
              <div className="pl-5 text-cyber-blue/80 text-glow-blue">{l.out}</div>
            </div>
          ))}
          {!done && (
            <div className="flex gap-2">
              <span className="text-cyber-green text-glow">$</span>
              <span className="text-gray-200">
                {typed}
                <span className="inline-block w-2 h-4 ml-0.5 bg-cyber-green animate-blink align-middle" />
              </span>
            </div>
          )}
          {done && (
            <div className="flex gap-2 animate-fade-in">
              <span className="text-cyber-green text-glow">$</span>
              <span className="inline-block w-2 h-4 bg-cyber-green animate-blink align-middle" />
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center justify-center gap-6 mt-4 text-xs text-gray-500 font-mono">
        <span className="flex items-center gap-1.5"><Cpu className="h-3.5 w-3.5 text-cyber-green/60" /> CPU: secure</span>
        <span className="flex items-center gap-1.5"><Wifi className="h-3.5 w-3.5 text-cyber-green/60" /> VPN: active</span>
      </div>
    </div>
  );
}
