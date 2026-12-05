import { useState } from 'react';
import { CLINIC_CONTACT } from '../data/clinicData';
import Modal from './Modal';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="WhatsApp clinic contact"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(37,211,102,0.38)] hover:bg-[#1EBE5D] transition-transform duration-200 hover:scale-105 flex items-center justify-center cursor-pointer"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 3.2C8.94 3.2 3.2 8.938 3.2 16c0 2.256.59 4.458 1.71 6.398L3.09 28.8l6.558-1.72A12.74 12.74 0 0 0 16.004 28.8C23.066 28.8 28.8 23.06 28.8 16S23.066 3.2 16.004 3.2Zm0 23.438a10.6 10.6 0 0 1-5.406-1.482l-.388-.23-3.892 1.02 1.04-3.794-.252-.4A10.58 10.58 0 0 1 5.362 16c0-5.876 4.77-10.646 10.642-10.646 5.874 0 10.644 4.77 10.644 10.646 0 5.874-4.77 10.638-10.644 10.638Zm5.838-7.972c-.32-.16-1.894-.934-2.186-1.04-.294-.106-.508-.16-.72.16-.214.32-.826 1.04-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.576-1.59-.952-.85-1.594-1.898-1.78-2.218-.188-.32-.02-.492.14-.652.144-.144.32-.374.48-.56.16-.186.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.988-2.374-.26-.624-.524-.54-.72-.55-.186-.01-.4-.01-.614-.01-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.146 3.094 1.306 3.308c.16.214 2.256 3.446 5.466 4.832.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.128.614-.092 1.894-.774 2.16-1.522.266-.746.266-1.386.186-1.52-.08-.134-.294-.214-.614-.374Z" />
        </svg>
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        subtitle="Direct Clinic Messaging"
        title="WhatsApp Clinic Desk"
      >
        <div className="space-y-4 text-sm sm:text-base text-[#542713]/90 leading-relaxed">
          <p>
            Use the clinic&apos;s official WhatsApp number below for appointment inquiries or
            direction assistance during consultation hours.
          </p>

          <div className="p-4 rounded-lg bg-white border border-[#542713]/12 space-y-1.5">
            <p className="text-xs font-medium uppercase tracking-wider text-[#6E4B3A]">
              Clinic WhatsApp Placeholder
            </p>
            <p className="text-base font-semibold text-[#542713] tabular-nums">
              {CLINIC_CONTACT.whatsappNumber}
            </p>
            <p className="text-xs text-[#6E4B3A]">{CLINIC_CONTACT.hours}</p>
          </div>

          <p className="text-xs text-[#6E4B3A]">
            Note: Replace the placeholder number in src/data/clinicData.ts with the verified
            clinic WhatsApp Business number before publishing.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#542713] text-[#FDFBF2] text-sm font-medium hover:bg-[#3B1A0B] transition-colors"
            >
              Open Appointment Form
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#542713]/20 text-[#542713] text-sm font-medium hover:bg-white transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
