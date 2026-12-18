import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_CONTACT, MONOGRAM_PATH, SERVICE_CATEGORIES } from '../data/clinicData';
import { Container, EASE, PrideFlagGlyph, SoftBlob, buttonClass } from './ui';

export default function Footer() {
  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Book an appointment', href: '#contact' },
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
                <a
                  href="https://www.linkedin.com/in/harshita-punugoti-616587349"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dr. P. Harshitha on LinkedIn"
                  className="grid h-11 w-11 place-items-center rounded-full bg-cream/5 ring-1 ring-cream/10 transition-all duration-300 hover:-translate-y-1 hover:bg-cream/15 cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
                    <rect width="24" height="24" rx="4.5" fill="#0A66C2" />
                    <path
                      d="M7.1 9.8H4.6v8.6h2.5V9.8zm-1.2-4a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zM19.4 13.7c0-2.5-1.3-3.9-3.3-3.9-1.5 0-2.2.8-2.6 1.4v-1.2H11v8.4h2.5v-4.7c0-1.2.2-2.4 1.7-2.4s1.5 1.4 1.5 2.5v4.6h2.7v-4.7z"
                      fill="#FFFFFF"
                    />
                  </svg>
                </a>
              </div>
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
              <PrideFlagGlyph />
              <span>LGBTQIA+ friendly · Everyone is welcome</span>
            </li>
            <InfoItem icon={<Mail className="h-4 w-4" />}>
              <a href={`mailto:${CLINIC_CONTACT.email}`} className="hover:text-cream">
                {CLINIC_CONTACT.email}
              </a>
            </InfoItem>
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

