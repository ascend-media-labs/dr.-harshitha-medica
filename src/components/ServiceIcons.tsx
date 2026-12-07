import {
  Activity,
  Apple,
  Baby,
  Dna,
  Flower2,
  Heart,
  HeartHandshake,
  HeartPulse,
  Microscope,
  Monitor,
  ShieldCheck,
  ShieldPlus,
  Sparkles,
  Stethoscope,
  Sun,
  Syringe,
  UserRound,
  Users,
} from 'lucide-react';
import type { ServiceCategoryId } from '../data/clinicData';

function UterusVector({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      {/* Symmetrical Uterus Body & Cervix */}
      <path
        d="M8.5 8.2C10.4 7 13.6 7 15.5 8.2C15.9 11.2 14.3 14.4 13.1 16.4V20H10.9V16.4C9.7 14.4 8.1 11.2 8.5 8.2Z"
        stroke="#B4654A"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#B4654A"
        fillOpacity="0.08"
      />
      {/* Fallopian Tubes */}
      <path
        d="M8.5 8.2C6.4 6.8 4 7.2 3.2 9.2"
        stroke="#B4654A"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M15.5 8.2C17.6 6.8 20 7.2 20.8 9.2"
        stroke="#B4654A"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {/* Ovaries */}
      <circle cx="4.5" cy="11.5" r="1.8" stroke="#B4654A" strokeWidth="1.55" />
      <circle cx="19.5" cy="11.5" r="1.8" stroke="#B4654A" strokeWidth="1.55" />
    </svg>
  );
}

function PregnantCareVector({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      {/* Head */}
      <circle cx="11.5" cy="5.5" r="2.2" stroke="#B4654A" strokeWidth="1.65" />
      {/* Graceful Maternal Silhouette */}
      <path
        d="M9.2 10.2C8.3 12.2 8.2 15.2 8.6 19.5H13.8C15.6 17.6 16.5 15.6 16 13.4C15.5 11.4 13.8 10.1 12.4 9.5"
        stroke="#B4654A"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#B4654A"
        fillOpacity="0.07"
      />
      {/* Cradling Arm */}
      <path
        d="M10.4 12.5C10.8 14.3 12.2 15.5 14.4 15.8"
        stroke="#B4654A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LaparoscopeVector({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <g transform="rotate(-35 12 12)">
        <rect
          x="3.5"
          y="9.75"
          width="5"
          height="4.5"
          rx="1.25"
          stroke="#B4654A"
          strokeWidth="1.65"
          fill="#B4654A"
          fillOpacity="0.08"
        />
        <path
          d="M8.5 12H20.5M11.5 9.75V14.25M13.5 14.25V17.5"
          stroke="#B4654A"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function CategoryHeaderIcon({ categoryId }: { categoryId: ServiceCategoryId }) {
  switch (categoryId) {
    case 'periods-pain-hormones':
      return <UterusVector className="w-7 h-7" />;
    case 'pregnancy-care':
      return <PregnantCareVector className="w-7 h-7" />;
    case 'minimally-invasive-surgery':
      return <LaparoscopeVector className="w-7 h-7" />;
    case 'wellness-prevention':
      return <Flower2 className="w-6 h-6 text-[#B4654A]" strokeWidth={1.65} aria-hidden="true" />;
  }
}

export function ServiceLineIcon({ serviceId }: { serviceId: string }) {
  const cls = 'w-[18px] h-[18px] text-[#B4654A]';

  switch (serviceId) {
    case 'pcos-pcod-care':
      return <UterusVector className="w-5 h-5" />;

    case 'fibroids-cysts-menstrual-disorders':
      return <Flower2 className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'endometriosis-care':
      return <HeartHandshake className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'hormonal-imbalance':
      return <Activity className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'adolescent-health':
      return <UserRound className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'menopause-care':
      return <Sun className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'preconception-genetic-counselling':
      return <Dna className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'antenatal-care':
      return <PregnantCareVector className="w-5 h-5" />;

    case 'high-risk-obstetrics':
      return <HeartPulse className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'pregnancy-ultrasound-fetal-monitoring':
      return <Monitor className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'normal-delivery':
      return <Baby className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'tolac-vbac':
      return <ShieldCheck className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'vaccinations-in-pregnancy':
      return <Syringe className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'postnatal-breastfeeding-support':
      return <Heart className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'laparoscopic-hysterectomy':
    case 'laparoscopic-myomectomy':
    case 'ovarian-cystectomy':
    case 'endometriosis-surgery':
      return <LaparoscopeVector className="w-5 h-5" />;

    case 'diagnostic-operative-hysteroscopy':
      return <Microscope className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'ectopic-pregnancy-management':
      return <ShieldPlus className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'annual-gynaecological-checkup':
      return <Stethoscope className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'cervical-cancer-screening':
      return <Microscope className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'hpv-vaccination':
      return <ShieldPlus className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'premarital-counselling':
      return <Users className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'sexual-reproductive-health':
      return <Sparkles className={cls} strokeWidth={1.65} aria-hidden="true" />;

    case 'diet-lifestyle-guidance':
    default:
      return <Apple className={cls} strokeWidth={1.65} aria-hidden="true" />;
  }
}
