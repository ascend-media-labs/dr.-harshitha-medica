export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
  subcaption: string;
}

export interface SpecialityItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName: 'stethoscope' | 'baby' | 'microscope';
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  iconName:
    | 'stethoscope'
    | 'shield-check'
    | 'calendar-heart'
    | 'sparkles'
    | 'baby'
    | 'microscope'
    | 'heart-pulse'
    | 'sun'
    | 'flower-2';
  overview: string;
  whatToExpect: string[];
}

export interface ClinicProduct {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  image: string;
  details: string;
  usageNote: string;
}

export interface ProductSlotTemplate {
  id: string;
  slotLabel: string;
  name: string;
  shortDescription: string;
  details: string;
}

export interface EducationArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  keyPoints: string[];
  bodyParagraphs: string[];
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName:
    | 'heart-handshake'
    | 'clipboard-list'
    | 'flower'
    | 'activity'
    | 'armchair'
    | 'message-circle-heart';
}

export const LOGO_PATH = '/assets/Dr._Harshitha_Medical_Logo_5eeff980.png';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'clinic-lounge',
    image: '/src/assets/images/hero_clinic_interior_1796454543091.jpg',
    alt: 'Calm private women’s healthcare clinic reception and waiting lounge with natural light and warm wood finishes',
    caption: 'Private Women’s Healthcare Clinic',
    subcaption: 'A serene, welcoming space built for comfort and privacy.',
  },
  {
    id: 'personalized-consultation',
    image: '/src/assets/images/service_womens_wellness_1796454544176.jpg',
    alt: 'Physician reviewing women’s health records in a sunlit private consultation room',
    caption: 'Unhurried One-on-One Consultations',
    subcaption: 'Thoughtful medical guidance tailored to every stage of womanhood.',
  },
  {
    id: 'laparoscopic-care',
    image: '/src/assets/images/hero_laparoscopic_suite_1796454543602.jpg',
    alt: 'Clean modern minimally invasive laparoscopic surgical suite with medical imaging monitors',
    caption: 'Minimally Invasive Laparoscopic Expertise',
    subcaption: 'Evidence-informed surgical care explained clearly at every step.',
  },
];

export const DOCTOR_PROFILE = {
  name: 'Dr. Harshitha',
  specialty: 'Gynaecologist & Laparoscopic Surgeon',
  portraitImage: '/src/assets/images/doctor_portrait_editorial_1796454545592.jpg',
  portraitAlt:
    'Doctor portrait placeholder representing a specialist female gynaecologist in a modern clinic consultation room',
  portraitPlaceholderNote:
    'Portrait placeholder — ready to be replaced with Dr. Harshitha’s verified studio photograph.',
  introduction:
    'Dr. Harshitha is a dedicated Gynaecologist and Laparoscopic Surgeon committed to providing respectful, clear, and individualized care for women across all stages of life.',
  gynaecologyExpertise:
    'Her gynaecological practice encompasses routine preventive screenings, menstrual health evaluation, hormonal and PCOS/PCOD care, antenatal guidance, uterine health consultations, and menopause support—always prioritizing clear communication so patients understand every option available to them.',
  laparoscopicExpertise:
    'In laparoscopic surgery, she focuses on minimally invasive diagnostic and therapeutic approaches designed around patient safety, careful pre-operative planning, and attentive post-operative follow-up.',
  carePhilosophy:
    'Every consultation is structured around unhurried listening, privacy, and evidence-based medical guidance without unnecessary interventions.',
  editableCredentials: [
    {
      label: 'Qualifications',
      value: '[Insert Verified Medical Degrees — e.g., MBBS, MS / DNB (OBG)]',
    },
    {
      label: 'Medical Registration',
      value: '[Insert State / National Medical Council Registration Number]',
    },
    {
      label: 'Primary Practice Focus',
      value: 'Gynaecology & Minimally Invasive Laparoscopic Surgery',
    },
    {
      label: 'Languages Spoken',
      value: '[Insert Consultation Languages]',
    },
  ],
};

// Populate this array with the clinic's verified product catalogue when available.
// Keeping it empty ensures no unverified medical products are fabricated.
export const CLINIC_PRODUCTS: ClinicProduct[] = [];

export const PRODUCT_SLOT_TEMPLATES: ProductSlotTemplate[] = [
  {
    id: 'slot-01',
    slotLabel: 'Catalogue Slot 01',
    name: 'Clinic Wellness Product Placeholder',
    shortDescription:
      'Reserved for clinic-approved women’s care or hygiene formulations supplied directly by Dr. Harshitha Medical.',
    details:
      'No medical products are listed prior to clinic verification. Once the clinic provides product names, images, and usage instructions in src/data/clinicData.ts, this editable card displays the verified product automatically.',
  },
  {
    id: 'slot-02',
    slotLabel: 'Catalogue Slot 02',
    name: 'Post-Consultation Care Kit Placeholder',
    shortDescription:
      'Ready to showcase curated post-operative or maternity support essentials once confirmed by the practice.',
    details:
      'This structured slot supports product photography, concise clinical guidance, and availability notes without displaying unverified claims or pricing.',
  },
  {
    id: 'slot-03',
    slotLabel: 'Catalogue Slot 03',
    name: 'Preventive Care Resource Placeholder',
    shortDescription:
      'Editable slot prepared for clinic-recommended supplements or diagnostic care kits supplied by the clinic.',
    details:
      'Patients interested in clinic-recommended care products should inquire directly during their appointment or via the clinic desk.',
  },
];

export const CLINIC_SERVICES: ServiceItem[] = [
  {
    id: 'general-gynaecology',
    title: 'General Gynaecology Consultation',
    shortDescription:
      'Comprehensive evaluation and compassionate guidance for everyday gynaecological concerns, discomfort, and routine check-ups.',
    image: '/src/assets/images/service_general_gynaecology.jpg',
    imageAlt:
      'Female gynaecologist consulting attentively with a patient in a calm, sunlit private clinic room',
    iconName: 'stethoscope',
    overview:
      'A private, unhurried consultation addressing symptoms, medical history, and preventive needs tailored to your age and life stage.',
    whatToExpect: [
      'Detailed discussion of symptoms and personal health history',
      'Clear explanation of any recommended clinical examinations or investigations',
      'Individualized care plan with time for all questions',
    ],
  },
  {
    id: 'preventive-healthcare',
    title: 'Women’s Preventive Healthcare',
    shortDescription:
      'Proactive annual wellness screenings and early health guidance designed to support long-term gynaecological well-being.',
    image: '/src/assets/images/service_preventive_healthcare.jpg',
    imageAlt:
      'Physician reviewing a preventive health screening schedule on a tablet with a relaxed patient',
    iconName: 'shield-check',
    overview:
      'Preventive visits focus on early awareness, age-appropriate screening schedules, and maintaining baseline reproductive and general health.',
    whatToExpect: [
      'Age-appropriate cervical and breast health screening guidance',
      'Review of lifestyle, nutrition, and preventive milestones',
      'Structured annual follow-up planning',
    ],
  },
  {
    id: 'menstrual-health',
    title: 'Menstrual Health Management',
    shortDescription:
      'Thorough assessment and supportive care for irregular cycles, painful periods, or heavy menstrual bleeding.',
    image: '/src/assets/images/service_menstrual_health.jpg',
    imageAlt:
      'Doctor explaining menstrual cycle health notes with a patient in a warm, sunlit consultation room',
    iconName: 'calendar-heart',
    overview:
      'Menstrual changes can reflect underlying hormonal, uterine, or lifestyle factors. Evaluation focuses on identifying causes calmly and accurately.',
    whatToExpect: [
      'Cycle pattern review and symptom mapping',
      'Targeted ultrasound or laboratory assessment when clinically indicated',
      'Practical, step-by-step management options explained clearly',
    ],
  },
  {
    id: 'pcos-pcod',
    title: 'PCOS / PCOD Consultation',
    shortDescription:
      'Balanced, evidence-based guidance for managing polycystic ovarian patterns, cycle regularity, and metabolic health.',
    image: '/src/assets/images/service_pcos_pcod.jpg',
    imageAlt:
      'Female doctor discussing holistic PCOS and metabolic wellness care with a smiling patient',
    iconName: 'sparkles',
    overview:
      'PCOS and PCOD affect women differently across adolescence and adulthood. Consultations focus on individualized symptom management and long-term well-being.',
    whatToExpect: [
      'Careful review of hormonal, cycle, and metabolic indicators',
      'Sustainable nutrition and daily habit counseling alongside medical care',
      'Supportive long-term monitoring tailored to personal goals',
    ],
  },
  {
    id: 'pregnancy-care',
    title: 'Pregnancy Care',
    shortDescription:
      'Attentive antenatal guidance, routine monitoring, and reassuring medical support throughout every trimester.',
    image: '/src/assets/images/service_pregnancy_care.jpg',
    imageAlt:
      'Expectant mother smiling during a reassuring antenatal consultation with her obstetrician',
    iconName: 'baby',
    overview:
      'Supportive prenatal consultations centered on maternal comfort, fetal monitoring milestones, and informed preparation for childbirth.',
    whatToExpect: [
      'Trimester-by-trimester check-ups and wellness tracking',
      'Review of essential scans, screenings, and nutritional support',
      'Open conversation around birth planning and postpartum recovery',
    ],
  },
  {
    id: 'laparoscopic-surgery',
    title: 'Laparoscopic Surgery',
    shortDescription:
      'Minimally invasive surgical consultation and procedures prioritized for precision, smaller incisions, and guided recovery.',
    image: '/src/assets/images/service_laparoscopic_surgery.jpg',
    imageAlt:
      'Modern minimally invasive laparoscopic surgical suite with high-definition monitors and sterile instruments',
    iconName: 'microscope',
    overview:
      'When surgical evaluation or intervention is indicated, minimally invasive laparoscopic techniques are discussed transparently with a focus on patient comfort.',
    whatToExpect: [
      'Thorough pre-operative imaging review and surgical counseling',
      'Clear explanation of procedure steps, risks, and expected recovery timeline',
      'Dedicated post-operative follow-up and recovery guidance',
    ],
  },
  {
    id: 'uterine-health',
    title: 'Uterine Health Consultation',
    shortDescription:
      'Focused evaluation for uterine fibroids, polyps, pelvic discomfort, and structural gynaecological concerns.',
    image: '/src/assets/images/service_uterine_health.jpg',
    imageAlt:
      'Gynaecologist reviewing pelvic ultrasound imaging with a patient in a quiet consultation room',
    iconName: 'heart-pulse',
    overview:
      'A structured assessment of uterine symptoms using careful clinical examination and imaging review to discuss conservative or surgical pathways.',
    whatToExpect: [
      'Diagnostic review of pelvic ultrasound or prior medical reports',
      'Balanced discussion of observation, medical therapy, or minimally invasive options',
      'Personalized follow-up schedule',
    ],
  },
  {
    id: 'menopause-management',
    title: 'Menopause Management',
    shortDescription:
      'Thoughtful support through perimenopause and menopause to address physical transitions, bone health, and daily comfort.',
    image: '/src/assets/images/service_menopause_management.jpg',
    imageAlt:
      'Middle-aged woman conversing comfortably with a compassionate female doctor in a sunlit clinic room',
    iconName: 'sun',
    overview:
      'Navigating midlife hormonal transitions requires empathetic listening and tailored guidance around sleep, mood, bone density, and comfort.',
    whatToExpect: [
      'Assessment of perimenopausal or menopausal symptoms',
      'Guidance on bone, cardiovascular, and pelvic floor wellness',
      'Individualized non-hormonal or medical management discussions',
    ],
  },
  {
    id: 'reproductive-health',
    title: 'Women’s Reproductive Health',
    shortDescription:
      'Confidential, supportive consultations covering preconception planning, fertility awareness, and reproductive wellness.',
    image: '/src/assets/images/service_reproductive_health.jpg',
    imageAlt:
      'Caring female doctor and young woman seated in a private clinic room for a reproductive health consultation',
    iconName: 'flower-2',
    overview:
      'Whether planning a pregnancy or seeking clarity about reproductive health, consultations offer evidence-aligned assessment and respectful counsel.',
    whatToExpect: [
      'Preconception health and baseline reproductive assessment',
      'Clear guidance on ovulation tracking and fertility wellness',
      'Supportive next-step recommendations without pressure',
    ],
  },
];

export const PATIENT_EDUCATION_ARTICLES: EducationArticle[] = [
  {
    id: 'womens-health-awareness',
    category: 'General Wellness',
    readTime: '4 min read',
    title: 'Women’s Health Awareness: Knowing What Baseline Care Looks Like',
    summary:
      'Why establishing routine gynaecological check-ins helps women notice subtle health shifts early and feel confident asking questions.',
    image: '/src/assets/images/education_editorial_care_1796454545905.jpg',
    imageAlt:
      'Open clothbound health journal, herbal tea cup, and eucalyptus stem on a sunlit stone and wood desk',
    keyPoints: [
      'Routine check-ups build familiarity and reduce anxiety around clinical visits.',
      'Tracking cycle changes, energy, and pain patterns helps your doctor spot trends.',
      'No symptom is too small to discuss during a scheduled consultation.',
    ],
    bodyParagraphs: [
      'Many women delay scheduling a gynaecological visit until discomfort becomes disruptive. Establishing a calm, preventive relationship with a specialist allows questions to be addressed before concerns escalate.',
      'Bringing a brief record of your menstrual dates, medications, and specific questions makes every consultation more productive and reassuring.',
      'Regular check-ins also evolve with you—shifting focus from cycle health in your twenties to family planning, perimenopause, and post-menopausal wellness over time.',
    ],
  },
  {
    id: 'menstrual-health',
    category: 'Menstrual Health',
    readTime: '4 min read',
    title: 'Understanding Your Menstrual Cycle & When to Seek Guidance',
    summary:
      'A practical guide to typical cycle variations, symptoms worth noting, and how clinicians evaluate irregular or painful periods.',
    keyPoints: [
      'Typical adult cycles range roughly from 21 to 35 days with modest variation.',
      'Persistent severe pain or soaking through protection every hour warrants evaluation.',
      'Simple cycle logs over 2–3 months provide valuable diagnostic context.',
    ],
    bodyParagraphs: [
      'Mild cramping and slight month-to-month shifts in cycle length are common, particularly during periods of travel, stress, or life transitions. However, pain that interferes with daily activities or unusually heavy bleeding should never be dismissed as something you simply must endure.',
      'During a menstrual health consultation, your doctor reviews cycle timing, flow volume, and associated symptoms such as fatigue or pelvic pressure to determine whether hormone checks or a simple pelvic ultrasound would be helpful.',
    ],
  },
  {
    id: 'pcos-pcod-awareness',
    category: 'Hormonal Health',
    readTime: '5 min read',
    title: 'PCOS & PCOD Awareness: Separating Facts from Common Myths',
    summary:
      'Clear educational context on polycystic ovarian patterns, insulin sensitivity, and sustainable day-to-day management.',
    keyPoints: [
      'Diagnosis involves clinical criteria—not ultrasound appearance alone.',
      'Symptoms vary widely from irregular periods to skin or metabolic changes.',
      'Long-term care combines sustainable nutrition, movement, and tailored medical support.',
    ],
    bodyParagraphs: [
      'PCOS and PCOD are frequently misunderstood. Not every ovarian cyst means PCOS, and ultrasound findings are always interpreted alongside cycle history and clinical evaluation.',
      'Because hormonal balance connects closely with sleep, stress, and metabolic health, individualized management works best when lifestyle adjustments and medical guidance complement one another.',
    ],
  },
  {
    id: 'pregnancy-health-education',
    category: 'Pregnancy Care',
    readTime: '5 min read',
    title: 'Pregnancy Health Education: Preparing for Each Trimester',
    summary:
      'An overview of antenatal visits, routine screenings, and everyday habits that support maternal comfort across pregnancy.',
    keyPoints: [
      'Early antenatal registration supports timely nutritional and screening guidance.',
      'Each trimester carries distinct milestone scans and physical adaptations.',
      'Open communication about sleep, swelling, or discomfort keeps care responsive.',
    ],
    bodyParagraphs: [
      'Prenatal care follows a steady rhythm designed to monitor both maternal well-being and fetal growth comfortably. Early visits typically establish baseline blood tests, nutritional supplementation, and expected milestone dates.',
      'As pregnancy progresses, consultations allow space to discuss physical changes, movement, emotional readiness, and questions about delivery and recovery.',
    ],
  },
  {
    id: 'menopause-awareness',
    category: 'Midlife Care',
    readTime: '4 min read',
    title: 'Menopause Awareness: Navigating Perimenopause with Clarity',
    summary:
      'Recognizing early perimenopausal transitions, supporting bone and heart wellness, and exploring comfortable symptom management.',
    keyPoints: [
      'Perimenopause can begin several years before periods stop completely.',
      'Sleep shifts, hot flashes, and cycle spacing changes are common experiences.',
      'Long-term preventive focus includes bone strength and cardiovascular health.',
    ],
    bodyParagraphs: [
      'The transition toward menopause is gradual, and many women experience shifting cycle lengths or sleep disruptions long before their final period. Understanding what is happening hormonally reduces uncertainty.',
      'A dedicated midlife consultation helps tailor practical lifestyle measures, pelvic wellness support, and medical options aligned with your health history.',
    ],
  },
  {
    id: 'preventive-gynaecological-care',
    category: 'Preventive Care',
    readTime: '4 min read',
    title: 'Preventive Gynaecological Care: Screenings Through the Decades',
    summary:
      'How periodic check-ups, cervical screenings, and breast awareness adapt to support women in their 20s, 30s, 40s, and beyond.',
    keyPoints: [
      'Preventive screenings aim to detect subtle cellular changes early.',
      'Screening intervals depend on age, personal history, and prior results.',
      'Keeping copies of previous reports simplifies ongoing preventive care.',
    ],
    bodyParagraphs: [
      'Preventive healthcare is quiet by design—it works best when you feel well. Routine screenings such as cervical cytology or HPV testing follow established intervals tailored to your medical profile.',
      'Your doctor can help map out an unhurried, personalized screening calendar so you always know what is due and why.',
    ],
  },
  {
    id: 'laparoscopic-surgery-awareness',
    category: 'Surgical Education',
    readTime: '5 min read',
    title: 'Laparoscopic Surgery Awareness: What Minimally Invasive Means',
    summary:
      'A calm, non-technical explanation of keyhole surgical evaluation, preparation steps, and typical recovery expectations.',
    keyPoints: [
      'Laparoscopy uses small keyhole incisions and a slender camera for visualization.',
      'Smaller incisions generally support gentler recovery compared to open surgery.',
      'Pre-operative counseling ensures you understand alternatives and recovery milestones.',
    ],
    bodyParagraphs: [
      'Hearing the word surgery naturally raises questions. Minimally invasive laparoscopy allows a surgeon to examine or treat pelvic conditions through small openings rather than a large abdominal incision.',
      'Before recommending any procedure, Dr. Harshitha reviews imaging, explains non-surgical alternatives where appropriate, and walks through preparation and home recovery in clear, everyday terms.',
    ],
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'patient-centered',
    number: '01',
    title: 'Patient-Centered Care',
    description:
      'Every clinical recommendation begins with your symptoms, comfort level, and personal priorities—never a rushed template.',
    iconName: 'heart-handshake',
  },
  {
    id: 'personalized-consultation',
    number: '02',
    title: 'Personalized Consultation',
    description:
      'Unhurried appointments designed to review your complete history and answer every question clearly in plain language.',
    iconName: 'clipboard-list',
  },
  {
    id: 'womens-health-focus',
    number: '03',
    title: 'Women’s Health Focus',
    description:
      'Dedicated clinical attention across adolescence, reproductive years, maternity, and midlife menopause transitions.',
    iconName: 'flower',
  },
  {
    id: 'advanced-surgical-approach',
    number: '04',
    title: 'Advanced Surgical Approach',
    description:
      'Thoughtful application of minimally invasive laparoscopic methods when surgery is clinically indicated.',
    iconName: 'activity',
  },
  {
    id: 'comfortable-experience',
    number: '05',
    title: 'Comfortable Consultation Experience',
    description:
      'A calm, private clinic setting crafted to ease anxiety and uphold dignity throughout every visit.',
    iconName: 'armchair',
  },
  {
    id: 'compassionate-guidance',
    number: '06',
    title: 'Compassionate Medical Guidance',
    description:
      'Respectful, non-judgmental medical partnership that supports informed decision-making at your own pace.',
    iconName: 'message-circle-heart',
  },
];

export const CLINIC_CONTACT = {
  addressLine1: '[Clinic Name & Suite / Building Placeholder]',
  addressLine2: '[Street Address, Area, City – PIN Code Placeholder]',
  phone: '[+91 XXXXX XXXXX]',
  whatsappNumber: '[+91 XXXXX XXXXX]',
  email: '[appointments@drharshithamedical.example]',
  hours: '[Mon – Sat · 10:00 AM – 1:30 PM & 5:00 PM – 8:00 PM]',
  sundayNote: '[Sunday: By Prior Appointment / Closed Placeholder]',
};

export const CLINIC_SPECIALITIES: SpecialityItem[] = [
  {
    id: 'gynaecology-care',
    title: 'Gynaecology Care',
    description:
      'Comprehensive preventive screenings, menstrual and hormonal evaluations, and personalized women’s healthcare across every life stage.',
    image: '/src/assets/images/service_womens_wellness_1796454544176.jpg',
    imageAlt:
      'Calm women’s gynaecology consultation room with physician reviewing digital health charts',
    iconName: 'stethoscope',
    highlights: [
      'Routine & Preventive Screenings',
      'Menstrual & PCOS/PCOD Care',
      'Uterine & Menopause Support',
    ],
  },
  {
    id: 'pregnancy-care',
    title: 'Pregnancy Care',
    description:
      'Attentive antenatal monitoring, trimester-by-trimester guidance, and reassuring maternal care tailored to a safe pregnancy journey.',
    image: '/src/assets/images/service_pregnancy_care.jpg',
    imageAlt:
      'Expectant mother smiling during a reassuring antenatal consultation with her obstetrician',
    iconName: 'baby',
    highlights: [
      'Trimester Antenatal Check-Ups',
      'Scan & Screening Guidance',
      'Birth & Postpartum Planning',
    ],
  },
  {
    id: 'laparoscopic-surgery',
    title: 'Laparoscopic Surgery',
    description:
      'Minimally invasive diagnostic and therapeutic surgical procedures designed for precision, smaller incisions, and smoother recovery.',
    image: '/src/assets/images/service_laparoscopic_surgery.jpg',
    imageAlt:
      'Modern minimally invasive laparoscopic surgical suite with high-definition monitors',
    iconName: 'microscope',
    highlights: [
      'Keyhole Minimally Invasive Care',
      'Pre-Operative Imaging Review',
      'Guided Post-Operative Recovery',
    ],
  },
];
