import { useState } from 'react';
import { SectionHeader } from './About';
import { supabase } from '../lib/supabase';
import { Send, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setError('');
    try {
      const { data, error: dbError } = await supabase
        .from('portfolio_messages')
        .insert({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        })
        .select('id')
        .single();

      if (dbError) throw dbError;
      if (!data) throw new Error('No response from server');

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Transmission failed. Try again.');
    }
  };

  return (
    <section id="contact" className="relative py-24 px-6 border-t border-cyber-border/50">
      <div className="mx-auto max-w-3xl">
        <SectionHeader index="05" title="contact" />
        <p className="mt-6 text-gray-400 font-mono text-sm">
          <span className="text-cyber-green">&gt;</span> Open a secure channel. I read every message.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5 animate-fade-up">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="name" required>
              <input
                type="text"
                required
                value={form.name}
                onChange={update('name')}
                placeholder="your name"
                className={inputCls}
                disabled={status === 'submitting'}
              />
            </Field>
            <Field label="email" required>
              <input
                type="email"
                required
                value={form.email}
                onChange={update('email')}
                placeholder="you@domain.com"
                className={inputCls}
                disabled={status === 'submitting'}
              />
            </Field>
          </div>
          <Field label="subject" required>
            <input
              type="text"
              required
              value={form.subject}
              onChange={update('subject')}
              placeholder="what's this about?"
              className={inputCls}
              disabled={status === 'submitting'}
            />
          </Field>
          <Field label="message" required>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={update('message')}
              placeholder="type your message..."
              className={`${inputCls} resize-none`}
              disabled={status === 'submitting'}
            />
          </Field>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="group inline-flex items-center gap-2 px-6 py-3 font-mono text-sm text-cyber-green border border-cyber-green/40 bg-cyber-green/5 clip-corner hover:bg-cyber-green/10 hover:box-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'submitting' ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> transmitting...</>
            ) : (
              <>./send_message <Send className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" /></>
            )}
          </button>

          {status === 'success' && (
            <div className="flex items-center gap-2 text-cyber-green font-mono text-sm animate-fade-in">
              <CheckCircle2 className="h-4 w-4" />
              Message received. I'll get back to you soon.
            </div>
          )}
          {status === 'error' && (
            <div className="flex items-center gap-2 text-cyber-danger font-mono text-sm animate-fade-in">
              <AlertTriangle className="h-4 w-4" />
              {error}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

const inputCls =
  'w-full bg-cyber-bg border border-cyber-border px-4 py-2.5 font-mono text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-cyber-green/50 focus:box-glow transition-all';

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-mono text-xs text-gray-500 mb-1.5 block">
        <span className="text-cyber-green/60">//</span> {label}{required && <span className="text-cyber-danger">*</span>}
      </span>
      {children}
    </label>
  );
}
