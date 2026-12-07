import { useState } from 'react';
import { ArrowRight, PackageOpen } from 'lucide-react';
import {
  CLINIC_PRODUCTS,
  PRODUCT_SLOT_TEMPLATES,
  type ClinicProduct,
  type ProductSlotTemplate,
} from '../data/clinicData';
import Modal from './Modal';

type SelectedProductItem =
  | { kind: 'product'; data: ClinicProduct }
  | { kind: 'template'; data: ProductSlotTemplate };

export default function ProductsSection() {
  const [selectedItem, setSelectedItem] = useState<SelectedProductItem | null>(null);

  const hasSuppliedCatalogue = CLINIC_PRODUCTS.length > 0;

  return (
    <section
      id="products"
      className="py-6 sm:py-8 lg:py-10 bg-[#FDFBF2] border-b border-[#542713]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-wider uppercase text-[#6E4B3A] mb-1">
              Products
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold text-[#542713] leading-tight">
              Clinic Care Catalogue
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#6E4B3A] leading-relaxed">
              {hasSuppliedCatalogue
                ? 'Clinic-verified women’s care and recovery essentials recommended directly by Dr. Harshitha Medical.'
                : 'This section is prepared for the clinic’s verified product catalogue. No external or unverified medical products are listed prior to clinic confirmation.'}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#542713] hover:text-[#3B1A0B] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Inquire at Clinic Desk</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {hasSuppliedCatalogue ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
            {CLINIC_PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="group h-full"
              >
                <div className="h-full flex flex-col bg-white border border-[#542713]/12 rounded-xl overflow-hidden transition-transform duration-200 group-hover:-translate-y-0.5">
                <div className="aspect-[16/10] bg-[#F7F2E4] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <p className="text-xs text-[#6E4B3A] mb-1">{product.category}</p>
                  <h3 className="font-serif text-xl font-semibold text-[#542713] leading-snug mb-1.5">
                    {product.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E4B3A] leading-relaxed flex-1 mb-3.5">
                    {product.shortDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedItem({ kind: 'product', data: product })}
                    className="min-h-[38px] px-4 py-1.5 rounded-lg border border-[#542713]/25 text-xs sm:text-sm font-medium text-[#542713] hover:bg-[#542713] hover:text-[#FDFBF2] transition-colors cursor-pointer self-start"
                  >
                    View Details
                  </button>
                </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
            {PRODUCT_SLOT_TEMPLATES.map((slot, index) => (
              <article
                key={slot.id}
                className="group h-full"
              >
                <div className="h-full flex flex-col bg-white border border-[#542713]/12 rounded-xl overflow-hidden transition-transform duration-200 group-hover:-translate-y-0.5">
                {/* Clean Editorial Visual Placeholder */}
                <div className="aspect-[16/8] bg-[#F7F2E4] border-b border-[#542713]/10 flex flex-col items-center justify-center p-3 text-center">
                  <div className="w-10 h-10 rounded-full border border-[#542713]/20 bg-white flex items-center justify-center mb-1.5 text-[#542713]">
                    <PackageOpen className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <p className="text-[11px] font-medium tracking-wider uppercase text-[#6E4B3A]">
                    {slot.slotLabel}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6E4B3A]/85">
                    Image Slot 0{index + 1} · Ready for Clinic Asset
                  </p>
                </div>

                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <p className="text-[11px] text-[#6E4B3A] mb-1">
                    Clinic Catalogue · Editable Slot
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#542713] leading-snug mb-1.5">
                    {slot.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E4B3A] leading-relaxed flex-1 mb-3.5">
                    {slot.shortDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedItem({ kind: 'template', data: slot })}
                    className="min-h-[38px] px-4 py-1.5 rounded-lg border border-[#542713]/25 text-xs sm:text-sm font-medium text-[#542713] hover:bg-[#542713] hover:text-[#FDFBF2] transition-colors cursor-pointer self-start"
                  >
                    View Details
                  </button>
                </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        subtitle={
          selectedItem?.kind === 'product'
            ? selectedItem.data.category
            : selectedItem?.data.slotLabel
        }
        title={selectedItem?.data.name ?? ''}
      >
        {selectedItem?.kind === 'product' ? (
          <div className="space-y-4 text-sm sm:text-base text-[#542713]/90 leading-relaxed">
            <div className="aspect-[16/9] rounded-lg overflow-hidden bg-[#F7F2E4] border border-[#542713]/10">
              <img
                src={selectedItem.data.image}
                alt={selectedItem.data.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p>{selectedItem.data.details}</p>
            <div className="p-4 rounded-lg bg-white border border-[#542713]/12">
              <p className="text-xs font-medium uppercase tracking-wider text-[#6E4B3A] mb-1">
                Clinical Guidance
              </p>
              <p className="text-sm text-[#542713]">{selectedItem.data.usageNote}</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-sm sm:text-base text-[#542713]/90 leading-relaxed">
            <p>{selectedItem?.data.shortDescription}</p>
            <div className="p-4 rounded-lg bg-white border border-[#542713]/12">
              <p className="text-xs font-medium uppercase tracking-wider text-[#6E4B3A] mb-1">
                Catalogue Readiness Note
              </p>
              <p className="text-sm text-[#542713]">{selectedItem?.data.details}</p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#contact"
                onClick={() => setSelectedItem(null)}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#542713] text-[#FDFBF2] text-sm font-medium hover:bg-[#3B1A0B] transition-colors"
              >
                Ask About Clinic Products
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
