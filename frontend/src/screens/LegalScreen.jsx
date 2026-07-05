import { useSearchParams } from 'react-router-dom';

const TERMS = [
  {
    h: '1. The Agreement',
    p: 'By using Nestoria, you agree to these terms. We believe in keeping things simple and transparent. If you do not agree, please refrain from using the platform. We may update these terms occasionally; the date at the bottom indicates the most recent revision.',
  },
  {
    h: '2. Your Profile',
    p: 'You are responsible for the security of your account credentials. You must be at least 18 years old to secure a reservation. We reserve the right to suspend or terminate accounts that abuse the platform, harass our hosts, or violate these terms.',
  },
  {
    h: '3. Reservations',
    p: 'A reservation is a direct agreement between you and the property host. Nestoria curates the collection and facilitates the payment, but is not a party to the stay itself. The prices shown include all applicable taxes. The host receives the booking total less our transparent 10% platform fee.',
  },
  {
    h: '4. Cancellations & Refunds',
    p: 'We offer full refunds for cancellations made up to 48 hours before check-in. Cancellations within 48 hours will incur a charge for the first night. After check-in, no refund will be issued. Hosts may offer credit at their discretion. Refunds are processed back to the original payment method within 7 business days.',
  },
  {
    h: '5. Host Responsibilities',
    p: 'Hosts warrant that their spaces are accurately represented, that they have legal authority to host guests, and that they will honour confirmed reservations. Repeated cancellations by a host compromise the guest experience and may result in removal from the collection.',
  },
  {
    h: '6. Guest Conduct',
    p: 'Guests agree to treat our hosts\' properties with care and respect house rules. Damages may be charged back to the guest at the host\'s reasonable discretion. Harassment of hosts or other guests is grounds for permanent removal from the platform.',
  },
  {
    h: '7. Intellectual property',
    p: 'All Nestoria-branded content — including photographs, illustrations, and editorial copy — is owned by Nestoria Inc. or its content partners. You may share links to listings; please do not reproduce content without permission.',
  },
  {
    h: '8. Limitation of liability',
    p: 'Nestoria is not liable for damages arising from the conduct of hosts, guests, or third parties. Our maximum liability for any claim is limited to the total amount you paid for the booking giving rise to the claim.',
  },
  {
    h: '9. Governing law',
    p: 'These terms are governed by the laws of India. Any dispute will be resolved in the courts of Bangalore, Karnataka.',
  },
  {
    h: '10. Contact',
    p: 'Questions about these terms? Write to legal@nestoria.example.',
  },
];

const PRIVACY = [
  {
    h: 'What we collect',
    p: 'Account information, reservation history, profile details you choose to share, and basic usage data. We strictly prohibit the use of third-party advertising trackers or invasive analytics.',
  },
  {
    h: 'How we use it',
    p: 'To process reservations, facilitate communication with your host, prevent fraud, and elevate the platform experience. We never sell your data. We never use your data to train AI models. We share only what is absolutely necessary with your host.',
  },
  {
    h: 'Cookies',
    p: 'We use a single session cookie to keep you securely logged in. We do not use tracking cookies, advertising cookies, or third-party cookies. Clearing your browser cookies will simply log you out.',
  },
];

export default function LegalScreen() {
  const items = TERMS;

  return (
    <div className="container-wide" style={{ paddingTop: 60, paddingBottom: 80 }}>
      <div className="mb-10" style={{ borderBottom: '1px solid var(--line)', paddingBottom: 32 }}>
        <div className="eyebrow mb-3">— Legal</div>
        <h1 className="h-1">Terms of service</h1>
        <p className="text-muted mt-3" style={{ fontSize: 14 }}>Last updated 24 May 2026.</p>
      </div>

      <div className="help-shell">
        <aside className="filters" style={{ position: 'sticky', top: 100, alignSelf: 'start' }}>
          
          <div className="hide-mobile">
            <div className="filter-title mb-4">Contents</div>
            <div className="stack" style={{ '--gap': '12px' }}>
              {items.map((s, i) => (
                <a key={i} href={`#sec-${i}`} className="text-muted" style={{ fontSize: 13, display: 'block', transition: 'color 0.2s' }}>{s.h}</a>
              ))}
            </div>
          </div>
        </aside>

        <div className="stack" style={{ '--gap': '64px' }}>
          {items.map((s, i) => (
            <section key={s.h} id={`sec-${i}`} className="fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
              <h2 className="h-3 mb-4" style={{ paddingBottom: 12 }}>{s.h}</h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ink-2)', maxWidth: 720 }}>{s.p}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
