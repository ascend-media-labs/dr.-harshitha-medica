import { useState, type ReactNode } from 'react';
import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINIC_CONTACT, MONOGRAM_PATH, SERVICE_CATEGORIES } from '../data/clinicData';
import { Container, EASE, SoftBlob, buttonClass } from './ui';

export default function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Book an appointment', href: '#contact' },
  ];

  const socialItems: Array<{
    id: string;
    label: string;
    href?: string;
    notice?: string;
    icon: ReactNode;
  }> = [
    {
      id: 'instagram',
      label: 'Instagram profile placeholder',
      notice:
        'Instagram profile placeholder — connect the clinic’s verified handle when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <defs>
            <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="50%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
          <circle
            cx="12"
            cy="12"
            r="4.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <circle cx="17.2" cy="6.8" r="1.15" fill="#FFFFFF" />
          <rect
            x="3.8"
            y="3.8"
            width="16.4"
            height="16.4"
            rx="4.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
        </svg>
      ),
    },
    {
      id: 'facebook',
      label: 'Facebook page placeholder',
      notice:
        'Facebook page placeholder — connect the clinic’s official Facebook page URL when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#1877F2" />
          <path
            d="M15.1 12.7l.4-2.6h-2.5V8.4c0-.7.3-1.4 1.4-1.4h1.1V4.8s-1-.2-2-.2c-2 0-3.3 1.2-3.3 3.4v2H8v2.6h2.2v6.3h2.8v-6.3h2.1z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
    {
      id: 'youtube',
      label: 'YouTube channel placeholder',
      notice:
        'YouTube channel placeholder — connect Dr. Harshitha’s patient education channel when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-7 h-6" aria-hidden="true">
          <path
            d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.7 12 4.7 12 4.7s-6.8 0-8.5.5a2.8 2.8 0 0 0-2 2C1 8.9 1 12 1 12s0 3.1.5 4.8a2.8 2.8 0 0 0 2 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 0 0 2-2c.5-1.7.5-4.8.5-4.8s0-3.1-.5-4.8z"
            fill="#FF0000"
          />
          <path d="M9.8 15.1V8.9l5.6 3.1-5.6 3.1z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 'linkedin',
      label: 'Dr. P. Harshitha on LinkedIn',
      href: 'https://www.linkedin.com/in/harshita-punugoti-616587349',
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="4.5" fill="#0A66C2" />
          <path
            d="M7.1 9.8H4.6v8.6h2.5V9.8zm-1.2-4a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zM19.4 13.7c0-2.5-1.3-3.9-3.3-3.9-1.5 0-2.2.8-2.6 1.4v-1.2H11v8.4h2.5v-4.7c0-1.2.2-2.4 1.7-2.4s1.5 1.4 1.5 2.5v4.6h2.7v-4.7z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
    {
      id: 'x',
      label: 'X (Twitter) profile placeholder',
      notice:
        'X (Twitter) profile placeholder — connect the clinic’s verified handle when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#0F1419" />
          <path
            d="M16.99 5.5h2.31l-5.05 5.77 5.94 7.85h-4.65l-3.64-4.76-4.17 4.76H5.42l5.4-6.17L5.12 5.5h4.77l3.29 4.35zm-.81 12.24h1.28L9.19 6.81H7.82z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp clinic inquiry placeholder',
      notice:
        'WhatsApp inquiry placeholder — connect the clinic’s verified WhatsApp Business number when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#25D366" />
          <path
            d="M17.1 14.3c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
  ];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="grain relative overflow-hidden bg-cocoa-deep text-cream">
      <SoftBlob className="-right-40 -top-40 h-[520px] w-[520px] opacity-20" color="bg-clay" />

      <Container className="relative">
        {/* Directory */}
        <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-cream py-3 pl-4 pr-5 transition-transform duration-300 hover:-translate-y-0.5"
              aria-label="Dr. P. Harshitha — Home"
            >
              <img src={MONOGRAM_PATH} alt="" className="h-10 w-auto shrink-0 object-contain sm:h-11" />
              <span className="flex flex-col leading-none">
                <span className="font-serif text-[22px] font-medium text-cocoa sm:text-2xl">
                  Dr. P. Harshitha
                </span>
                <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.14em] text-clay sm:text-[10px] sm:tracking-[0.16em]">
                  Obstetrician &amp; Gynaecologist · Laparoscopic Surgeon
                </span>
              </span>
            </a>
            <p className="max-w-sm text-[15px] leading-relaxed text-cream/70">
              Dr. P. Harshitha · MBBS, MS (OBG), FMAS · Obstetrician &amp; Gynaecologist ·
              Laparoscopic Surgeon.
            </p>
            <p className="text-xs tabular-nums text-cream/45">
              Telangana State Medical Council Reg. No. TSMC/FMR/32523
            </p>

            <div>
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-cream/45">
                Connect with us
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {socialItems.map((item) =>
                  item.href ? (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="grid h-11 w-11 place-items-center rounded-full bg-cream/5 ring-1 ring-cream/10 transition-all duration-300 hover:-translate-y-1 hover:bg-cream/15 cursor-pointer"
                    >
                      {item.icon}
                    </a>
                  ) : (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => item.notice && setSocialNotice(item.notice)}
                      aria-label={item.label}
                      className="grid h-11 w-11 place-items-center rounded-full bg-cream/5 ring-1 ring-cream/10 transition-all duration-300 hover:-translate-y-1 hover:bg-cream/15 cursor-pointer"
                    >
                      {item.icon}
                    </button>
                  ),
                )}
              </div>
              <AnimatePresence>
                {socialNotice && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 max-w-sm text-xs text-cream/60"
                  >
                    {socialNotice}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <FooterColumn title="Explore" className="lg:col-span-2">
            {quickLinks.map((link) => (
              <FooterLink key={link.href} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Clinical services" className="lg:col-span-3">
            {SERVICE_CATEGORIES.map((category) => (
              <FooterLink key={category.id} href={`#category/${category.id}`}>
                {category.title}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Consulting & hours" className="lg:col-span-3">
            <InfoItem icon={<MapPin className="h-4 w-4" />}>
              {CLINIC_CONTACT.addressLine1}, {CLINIC_CONTACT.addressLine2}
            </InfoItem>
            <InfoItem icon={<Phone className="h-4 w-4" />}>
              <a href={CLINIC_CONTACT.telHref} className="tabular-nums hover:text-cream">
                {CLINIC_CONTACT.phone}
              </a>
            </InfoItem>
            <li className="flex items-center gap-2 text-[15px] leading-snug text-cream/70">
              <span role="img" aria-label="LGBTQIA+ friendly" className="shrink-0">🏳️‍🌈</span>
              <span>LGBTQIA+ friendly · Everyone is welcome</span>
            </li>
            <InfoItem icon={<Mail className="h-4 w-4" />}>{CLINIC_CONTACT.email}</InfoItem>
            <InfoItem icon={<Clock className="h-4 w-4" />}>{CLINIC_CONTACT.hours}</InfoItem>
          </FooterColumn>
        </div>

        {/* Signature: faint watermark that fills with a gold sweep on hover */}
        <div aria-hidden="true" className="select-none overflow-hidden pb-4">
          <motion.div
            initial={{ y: '40%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: EASE }}
            className="footer-signature group relative mx-auto w-fit cursor-default whitespace-nowrap font-serif text-[15.5vw] font-light italic leading-[0.8] xl:text-[200px]"
          >
            <span className="block text-cream/[0.07] transition-colors duration-700 group-hover:text-cream/[0.04]">
              Dr. P. Harshitha
            </span>
            <span className="footer-signature-fill pointer-events-none absolute inset-0 block">
              Dr. P. Harshitha
            </span>
            <span className="footer-signature-line pointer-events-none absolute inset-x-0 -bottom-3 block h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-cream/10 py-8 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Dr. Harshitha. All rights reserved.</p>
          <p className="max-w-xl md:text-center">
            Medical disclaimer: Information on this website is for patient education only and does
            not replace an in-person medical consultation.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className={`${buttonClass('ghost', 'sm')} self-start md:self-auto`}
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
  className = '',
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-gold">{title}</h3>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <a
        href={href}
        className="group inline-flex items-center gap-2 text-[15px] text-cream/70 transition-colors duration-300 hover:text-cream"
      >
        <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-4" />
        {children}
      </a>
    </li>
  );
}

function InfoItem({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[15px] leading-snug text-cream/70">
      <span className="mt-0.5 text-gold">{icon}</span>
      <span>{children}</span>
    </li>
  );
}

