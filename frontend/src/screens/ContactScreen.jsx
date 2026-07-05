import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Icon from '../components/Icon.jsx';

const schema = z.object({
  name:    z.string().min(2, 'Please provide your name'),
  email:   z.string().email('Enter a valid email'),
  subject: z.string().min(2, 'Please select a subject'),
  message: z.string().min(10, 'Please provide enough detail for a prompt response'),
});

export default function ContactScreen() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = () => {
    // Demo: no backend send. Just acknowledge.
    setSent(true);
    setTimeout(() => { setSent(false); reset(); }, 4000);
  };

  return (
    <div style={{ position: 'relative', minHeight: 'calc(100vh - var(--header-height))', overflow: 'hidden' }}>
      {/* Subtle abstract gradient background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, background: 'linear-gradient(145deg, var(--bg) 0%, color-mix(in oklab, var(--accent-soft) 40%, var(--bg)) 100%)' }} />
      <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '60%', height: '60%', background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)', opacity: 0.08, filter: 'blur(80px)', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, var(--accent-2) 0%, transparent 70%)', opacity: 0.08, filter: 'blur(80px)', zIndex: 0 }} />

      <div className="container-wide relative" style={{ zIndex: 1, paddingTop: 60, paddingBottom: 80 }}>
      <div className="mb-8">
        <div className="eyebrow mb-3">— Contact</div>
        <h1 className="h-1" style={{ maxWidth: 720 }}>Start a conversation.</h1>
        <p className="section-sub mt-3" style={{ maxWidth: 540, fontSize: 16 }}>
          Whether you have questions about a specific property or wish to discuss a partnership, we are here to assist. We aim to respond within 24 hours.
        </p>
      </div>

      <div className="contact-layout mt-10">
        {/* Form */}
        <form className="card-flat" style={{ margin: '0 auto', maxWidth: 720, padding: 40, background: 'rgba(255, 255, 255, 0.6)', backdropFilter: 'blur(30px)', WebkitBackdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.6)', boxShadow: '0 24px 48px rgba(0,0,0,0.03)' }} onSubmit={handleSubmit(onSubmit)}>
          <h2 className="h-3 mb-6" style={{ textAlign: 'center' }}>Send an inquiry</h2>

          {sent ? (
            <div className="fade-up" style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--accent-soft)', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                <Icon name="check" size={28} />
              </div>
              <div className="serif" style={{ fontSize: 26 }}>Thank you. We will be in touch shortly.</div>
              <p className="text-muted mt-3">Please monitor your inbox for our response.</p>
            </div>
          ) : (
            <>
              <div className="form-row-2">
                <div className="field">
                  <label className="field-label">Name</label>
                  <input className="input" placeholder="Your name" {...register('name')} />
                  {errors.name && <small style={{ color: 'var(--danger)' }}>{errors.name.message}</small>}
                </div>
                <div className="field">
                  <label className="field-label">Email</label>
                  <input className="input" type="email" placeholder="you@example.com" {...register('email')} />
                  {errors.email && <small style={{ color: 'var(--danger)' }}>{errors.email.message}</small>}
                </div>
              </div>
              <div className="field mt-3">
                <label className="field-label">Subject</label>
                <select className="select" {...register('subject')}>
                  <option value="">Choose…</option>
                  <option value="booking">Booking enquiry</option>
                  <option value="property">A property-specific question</option>
                  <option value="hosting">I want to list a property</option>
                  <option value="press">Press & Media</option>
                  <option value="other">Something else</option>
                </select>
                {errors.subject && <small style={{ color: 'var(--danger)' }}>{errors.subject.message}</small>}
              </div>
              <div className="field mt-3">
                <label className="field-label">Message</label>
                <textarea className="input" rows={6} placeholder="A line or two about what you're after." {...register('message')} />
                {errors.message && <small style={{ color: 'var(--danger)' }}>{errors.message.message}</small>}
              </div>
              <div className="row mt-6" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <button className="btn btn-primary mt-4" style={{ width: '100%' }}>Send message</button>
              </div>
          </>
          )}
        </form>
        
        {/* Info row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24, marginTop: 80 }}>
          <div className="card-flat" style={{ padding: 32 }}>
            <div className="eyebrow mb-2">— Email</div>
            <a href="mailto:hello@nestoria.example" className="serif" style={{ fontSize: 20, borderBottom: '1px solid var(--line-strong)' }}>
              hello@nestoria.example
            </a>
            <p className="text-muted mt-3" style={{ fontSize: 13 }}>For booking support and general editorial inquiries.</p>
          </div>
          <div className="card-flat" style={{ padding: 32 }}>
            <div className="eyebrow mb-2">— Hosting</div>
            <a href="mailto:hosts@nestoria.example" className="serif" style={{ fontSize: 20, borderBottom: '1px solid var(--line-strong)' }}>
              hosts@nestoria.example
            </a>
            <p className="text-muted mt-3" style={{ fontSize: 13 }}>To discuss listing your independent property with us.</p>
          </div>
          <div className="card-flat" style={{ padding: 32 }}>
            <div className="eyebrow mb-2">— Phone</div>
            <div className="serif" style={{ fontSize: 20 }}>+91 80 4567 8910</div>
            <p className="text-muted mt-3" style={{ fontSize: 13 }}>Available weekdays, 10am – 7pm IST.</p>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
