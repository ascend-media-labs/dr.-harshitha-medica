import type { ServiceCategoryId } from '../data/clinicData';

export function CategoryHeaderIcon({ categoryId }: { categoryId: ServiceCategoryId }) {
  switch (categoryId) {
    case 'periods-pain-hormones':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
          <ellipse cx="7" cy="14" rx="3" ry="2.2" stroke="#B4654A" strokeWidth="1.6" />
          <ellipse cx="29" cy="14" rx="3" ry="2.2" stroke="#B4654A" strokeWidth="1.6" />
          <path
            d="M13 10C10 8 6.5 8 5 10.5M23 10C26 8 29.5 8 31 10.5"
            stroke="#B4654A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M13 10C15 8.5 21 8.5 23 10C23.6 13.5 21.5 18 19.5 21.5L19 28H17L16.5 21.5C14.5 18 12.4 13.5 13 10Z"
            stroke="#B4654A"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pregnancy-care':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
          <circle cx="18" cy="8.5" r="3.2" stroke="#B4654A" strokeWidth="1.6" />
          <path
            d="M15 13.5C13.5 16 13 20 13.5 24V29H21.5C22.5 26 24.5 23.5 24 20C23.5 17 21 15 19.5 13.5"
            stroke="#B4654A"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 18C15.5 21 17 23.5 20.5 24"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'minimally-invasive-surgery':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
          <g transform="rotate(-35 18 18)">
            <rect
              x="5"
              y="15.5"
              width="7"
              height="5"
              rx="1.5"
              stroke="#B4654A"
              strokeWidth="1.6"
            />
            <path
              d="M12 18H29L32 18M16 15.5V20.5M18 20.5V25L20 27"
              stroke="#B4654A"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'wellness-prevention':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" aria-hidden="true">
          <path
            d="M18 8C20.5 12 20.5 17 18 21C15.5 17 15.5 12 18 8Z"
            stroke="#B4654A"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M18 21C13 19.5 10 16 10 11.5C13.5 12 16.5 15 18 21ZM18 21C23 19.5 26 16 26 11.5C22.5 12 19.5 15 18 21Z"
            stroke="#B4654A"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M18 21C12 21.5 8 20 6.5 17C8.5 22 13 24.5 18 24.5C23 24.5 27.5 22 29.5 17C28 20 24 21.5 18 21Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function ServiceLineIcon({ serviceId }: { serviceId: string }) {
  const cls = 'w-5 h-5';

  switch (serviceId) {
    case 'pcos-pcod-care':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="5" cy="9" r="2" stroke="#B4654A" strokeWidth="1.5" />
          <circle cx="19" cy="9" r="2" stroke="#B4654A" strokeWidth="1.5" />
          <path
            d="M8.5 7C10.5 6 13.5 6 15.5 7C15.8 10 14.2 13.5 13 15.5V19H11V15.5C9.8 13.5 8.2 10 8.5 7Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'fibroids-cysts-menstrual-disorders':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M8 7C10 5.5 14 5.5 16 7C16.5 10.5 14.5 14 13 16V19H11V16C9.5 14 7.5 10.5 8 7Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="10.5" r="1.5" fill="#B4654A" />
          <circle cx="5.5" cy="9.5" r="1.8" stroke="#B4654A" strokeWidth="1.4" />
        </svg>
      );

    case 'endometriosis-care':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M12 20C12 20 5 15.5 5 9.8C5 7.2 7 5.5 9.2 5.5C10.6 5.5 11.5 6.3 12 7.2C12.5 6.3 13.4 5.5 14.8 5.5C17 5.5 19 7.2 19 9.8C19 15.5 12 20 12 20Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2" stroke="#B4654A" strokeWidth="1.4" />
        </svg>
      );

    case 'hormonal-imbalance':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="7" cy="12" r="2.5" stroke="#B4654A" strokeWidth="1.5" />
          <circle cx="17" cy="8" r="2.2" stroke="#B4654A" strokeWidth="1.5" />
          <circle cx="16.5" cy="16.5" r="2.2" stroke="#B4654A" strokeWidth="1.5" />
          <path
            d="M9.3 11L14.8 8.8M9.3 13L14.5 15.5"
            stroke="#B4654A"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'adolescent-health':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="12" cy="8" r="3" stroke="#B4654A" strokeWidth="1.5" />
          <path
            d="M7 19C7 15.8 9.2 14 12 14C14.8 14 17 15.8 17 19"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M9 7.5C9.5 5 14.5 5 15 7.5"
            stroke="#B4654A"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'menopause-care':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="3.5" stroke="#B4654A" strokeWidth="1.5" />
          <path
            d="M12 4.5V6.5M12 17.5V19.5M4.5 12H6.5M17.5 12H19.5M6.7 6.7L8.1 8.1M15.9 15.9L17.3 17.3M17.3 6.7L15.9 8.1M8.1 15.9L6.7 17.3"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'preconception-genetic-counselling':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M8 4C8 8 16 10 16 14C16 18 8 20 8 20M16 4C16 8 8 10 8 14C8 18 16 20 16 20"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M9.5 7H14.5M9.5 17H14.5" stroke="#B4654A" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'antenatal-care':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="12" cy="6" r="2.2" stroke="#B4654A" strokeWidth="1.5" />
          <path
            d="M10 9.5C9 11.5 9 14.5 9.5 19H14.5C15.5 17 16.5 15 16 12.8C15.6 11 14 10 13 9.5"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'high-risk-obstetrics':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M12 19.5C12 19.5 5 15 5 9.5C5 7 7 5.5 9 5.5C10.5 5.5 11.5 6.3 12 7.2C12.5 6.3 13.5 5.5 15 5.5C17 5.5 19 7 19 9.5C19 15 12 19.5 12 19.5Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 11.5H9.8L11 9L12.8 14L14 11.5H16.5"
            stroke="#B4654A"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pregnancy-ultrasound-fetal-monitoring':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <rect x="4.5" y="5.5" width="15" height="11" rx="2" stroke="#B4654A" strokeWidth="1.5" />
          <path
            d="M8 12.5C9.5 10.5 14.5 10.5 16 12.5M9 19H15M12 16.5V19"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'normal-delivery':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="12" cy="7.5" r="2.8" stroke="#B4654A" strokeWidth="1.5" />
          <path
            d="M8.5 10.5C7.5 13 8 17 9.5 19C10.5 20 13.5 20 14.5 19C16 17 16.5 13 15.5 10.5C14 11.5 10 11.5 8.5 10.5Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'tolac-vbac':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M12 4L18 6.5V11.5C18 15.5 15.4 18.7 12 20C8.6 18.7 6 15.5 6 11.5V6.5L12 4Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 12L11.2 13.7L14.8 10"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'vaccinations-in-pregnancy':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M16.5 4.5L19.5 7.5M18 6L15 9M9 15L6 18M5 19L7 17M10 10L14 14L9.5 18.5L5.5 14.5L10 10Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'postnatal-breastfeeding-support':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="10" cy="7" r="2.3" stroke="#B4654A" strokeWidth="1.5" />
          <circle cx="15.5" cy="10.5" r="1.8" stroke="#B4654A" strokeWidth="1.4" />
          <path
            d="M6.5 19C6.5 14.5 7.8 11 10 10.5C11.8 10 13 11.5 14.5 13C16.5 13.5 17.5 15.5 17 17.5C16.5 18.8 15 19 13.5 19H6.5Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'laparoscopic-hysterectomy':
    case 'laparoscopic-myomectomy':
    case 'ovarian-cystectomy':
    case 'endometriosis-surgery':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <g transform="rotate(-35 12 12)">
            <rect x="3.5" y="10" width="4.5" height="4" rx="1" stroke="#B4654A" strokeWidth="1.5" />
            <path
              d="M8 12H20.5M11 10V14M12.5 14V17"
              stroke="#B4654A"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case 'diagnostic-operative-hysteroscopy':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="12" cy="10" r="4.5" stroke="#B4654A" strokeWidth="1.5" />
          <path
            d="M12 14.5V20M9.5 10H14.5"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ectopic-pregnancy-management':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M8 8C10 6.5 14 6.5 16 8C16.5 11.5 14.5 15 13 17V19.5H11V17C9.5 15 7.5 11.5 8 8Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="9" r="2" stroke="#B4654A" strokeWidth="1.4" />
        </svg>
      );

    case 'annual-gynaecological-checkup':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M7 5V10C7 12.8 9.2 15 12 15C14.8 15 17 12.8 17 10V5M12 15V18.5C12 19.6 12.9 20.5 14 20.5C15.1 20.5 16 19.6 16 18.5V16"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="16" cy="15" r="1.5" stroke="#B4654A" strokeWidth="1.4" />
        </svg>
      );

    case 'cervical-cancer-screening':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M10 5H14V11L12 13L10 11V5Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M7 18.5H17M12 13V18.5M14 9C16.5 9.5 18 11.5 18 14.5"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'hpv-vaccination':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M12 4L18 6.5V11.5C18 15.5 15.4 18.7 12 20C8.6 18.7 6 15.5 6 11.5V6.5L12 4Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 9V15M9 12H15" stroke="#B4654A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'premarital-counselling':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <circle cx="9.5" cy="9" r="2.5" stroke="#B4654A" strokeWidth="1.5" />
          <circle cx="14.5" cy="9" r="2.5" stroke="#B4654A" strokeWidth="1.5" />
          <path
            d="M5.5 18C5.5 15.5 7.2 14 9.5 14C10.5 14 11.4 14.3 12 14.9C12.6 14.3 13.5 14 14.5 14C16.8 14 18.5 15.5 18.5 18"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'sexual-reproductive-health':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M12 17.5C12 17.5 7 14 7 10C7 8.2 8.4 7 10 7C11 7 11.6 7.5 12 8.2C12.4 7.5 13 7 14 7C15.6 7 17 8.2 17 10C17 14 12 17.5 12 17.5Z"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'diet-lifestyle-guidance':
    default:
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M12 8C14 8 17 9.5 17 13.5C17 17 14.5 19.5 12 19.5C9.5 19.5 7 17 7 13.5C7 9.5 10 8 12 8Z"
            stroke="#B4654A"
            strokeWidth="1.5"
          />
          <path
            d="M12 8C12 6 13.5 4.5 15.5 4.5"
            stroke="#B4654A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
