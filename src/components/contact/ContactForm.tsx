import React, { useState } from 'react';
import { Send, CheckCircle2, Mail, Loader2, ArrowUpRight, AlertCircle } from 'lucide-react';
import { submitContactMessage, type SubmissionStatus } from '../../lib/contact';
import { siteConfig } from '../../data/site';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle');
    }
  };

  const mailtoHref = `mailto:${siteConfig.socials.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(formData.message || 'Hello Harpreet,')}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('All fields are required.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const res = await submitContactMessage(formData);

    if (res.success) {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } else if (res.message === 'UNCONFIGURED_ENDPOINT') {
      setStatus('unconfigured');
      // Automatically launch mail client for seamless visitor experience
      window.location.href = mailtoHref;
    } else {
      setStatus('error');
      setErrorMessage(res.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl bg-[#131110]/80 backdrop-blur-sm border border-dossier-border p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Name Input */}
        <div className="space-y-1.5">
          <label htmlFor="name" className="block font-mono text-xs text-dossier-secondary">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full rounded-xl px-4 py-3 bg-dossier-bg border border-dossier-border text-dossier-primary placeholder:text-dossier-muted text-sm font-sans focus:outline-none focus:border-dossier-accent transition-colors"
          />
        </div>

        {/* Email Input */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="block font-mono text-xs text-dossier-secondary">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full rounded-xl px-4 py-3 bg-dossier-bg border border-dossier-border text-dossier-primary placeholder:text-dossier-muted text-sm font-sans focus:outline-none focus:border-dossier-accent transition-colors"
          />
        </div>
      </div>

      {/* Message Textarea */}
      <div className="space-y-1.5">
        <label htmlFor="message" className="block font-mono text-xs text-dossier-secondary">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me about the role, project, or idea..."
          className="w-full rounded-xl px-4 py-3 bg-dossier-bg border border-dossier-border text-dossier-primary placeholder:text-dossier-muted text-sm font-sans focus:outline-none focus:border-dossier-accent transition-colors resize-y"
        />
      </div>

      {/* Honest Feedback States */}
      {status === 'success' && (
        <div className="rounded-xl p-4 bg-amber-950/40 border border-amber-500/40 text-amber-300 font-mono text-xs flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold uppercase tracking-wider">Message Sent</div>
            <p className="mt-0.5 text-amber-200/90 font-sans">
              Thanks for reaching out. Harpreet will review and follow up shortly.
            </p>
          </div>
        </div>
      )}

      {status === 'unconfigured' && (
        <div className="rounded-xl p-4 bg-dossier-surface-elevated border border-dossier-accent text-dossier-primary font-mono text-xs space-y-2.5">
          <div className="flex items-start gap-2.5">
            <Mail className="w-4 h-4 text-dossier-accent shrink-0 mt-0.5" />
            <div>
              <div className="font-bold uppercase tracking-wider text-dossier-primary">
                Opening Mail Client
              </div>
              <p className="mt-1 text-dossier-secondary font-sans text-xs leading-relaxed">
                Your email app should open with your message pre-filled. If not, use the button below:
              </p>
            </div>
          </div>
          <div className="pt-1 pl-6">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 bg-dossier-primary text-dossier-bg font-medium text-xs hover:bg-dossier-accent transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Launch Mail Client</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="rounded-xl p-4 bg-rose-950/40 border border-rose-500/40 text-rose-300 font-mono text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold uppercase tracking-wider">Could Not Send</div>
            <p className="text-rose-200/90 font-sans text-xs">
              {errorMessage || 'Unable to deliver message directly.'} You can email Harpreet directly at:
            </p>
            <a href={mailtoHref} className="inline-flex items-center gap-1 text-dossier-accent underline font-mono text-xs">
              {siteConfig.socials.email}
            </a>
          </div>
        </div>
      )}

      {/* CTA Button */}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center gap-2 rounded-full py-3 px-7 text-sm font-medium bg-dossier-accent text-dossier-bg hover:bg-dossier-primary active:scale-[0.99] disabled:opacity-50 transition-all cursor-pointer"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>Send message</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
};
