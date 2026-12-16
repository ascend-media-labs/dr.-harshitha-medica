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

export type ServiceCategoryId =
  | 'periods-pain-hormones'
  | 'pregnancy-care'
  | 'minimally-invasive-surgery'
  | 'wellness-prevention';

export interface ServiceCategory {
  id: ServiceCategoryId;
  number: string;
  title: string;
  intro: string;
}

export interface ServiceItem {
  id: string;
  categoryId: ServiceCategoryId;
  categoryLabel: string;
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
export const MONOGRAM_PATH = '/assets/Dr._Harshitha_Monogram.png';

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

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  /** CSS object-position for the cropped grid thumbnail. */
  position?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: '/assets/gallery/laparoscopy-3d-monitor.jpg',
    alt: 'Dr. Harshitha performing a laparoscopic procedure while watching the 3D surgical monitor',
    caption: 'Laparoscopic surgery with 3D imaging',
    position: '70% center',
  },
  {
    src: '/assets/gallery/fibroid-summit-2026.jpg',
    alt: 'Dr. Harshitha speaking at the Fibroid Asian Leadership Summit 2026 in Hyderabad',
    caption: 'Speaker, Fibroid Asian Leadership Summit 2026',
    position: 'center 40%',
  },
  {
    src: '/assets/gallery/newborn-delivery.jpg',
    alt: 'Dr. Harshitha smiling while holding a newborn baby',
    caption: 'Welcoming a newborn',
    position: 'center 30%',
  },
  {
    src: '/assets/gallery/laparoscopy-team.jpg',
    alt: 'Dr. Harshitha leading a laparoscopic surgery with her team in the operating theatre',
    caption: 'Leading the laparoscopy team',
    position: 'center 55%',
  },
  {
    src: '/assets/gallery/hysteroscopy-3d.jpg',
    alt: 'Surgical team wearing 3D glasses during a minimally invasive procedure',
    caption: 'Minimally invasive procedure in 3D',
    position: '75% center',
  },
  {
    src: '/assets/gallery/open-surgery.jpg',
    alt: 'Dr. Harshitha operating alongside a surgical assistant',
    caption: 'In the operating theatre',
    position: 'center 30%',
  },
];

export const DOCTOR_PROFILE = {
  name: 'Dr. P. Harshitha',
  specialty: 'MBBS · MS (OBSTETRICS & GYNAECOLOGY) · FMAS',
  portraitImage: '/assets/doctor_harshitha_cutout.png',
  portraitAlt: 'Dr. P. Harshitha — OBGYN & Laparoscopic Surgeon in Hyderabad',
  portraitPlaceholderNote:
    'Dr. P. Harshitha · Senior Registrar, KIMS Cuddles, Kondapur, Hyderabad.',
  introduction:
    'Dr. P. Harshitha is an obstetrician, gynaecologist and laparoscopic surgeon who consults at KIMS, Kondapur.',
  gynaecologyExpertise: '',
  laparoscopicExpertise:
    'She cares for women through all nine months of pregnancy and every gynaecological concern, from periods and PCOS to endometriosis and fibroids. Her approach is calm and evidence-based: medical management first wherever it works, and minimally invasive surgery only when it is truly needed.',
  carePhilosophy:
    'Every consultation is built around unhurried listening, honest explanations in plain language, and respectful care across every stage of womanhood.',
  editableCredentials: [
    {
      label: 'Academic Recognition',
      value: 'All India 2nd rank, ICOG endoscopy course (academic wing of FOGSI)',
    },
    {
      label: 'Fellowship',
      value: 'Fellowship in Gynaecological Endoscopy',
    },
    {
      label: 'Membership',
      value: 'Member, FOGSI',
    },
    {
      label: 'Languages Spoken',
      value: 'Consultations in English, Telugu, Hindi and Marathi.',
    },
  ],
  qualifications: [
    {
      title: 'MBBS',
      institution:
        'Dr. D. Y. Patil Medical College, Hospital & Research Centre, Pune',
      period: '2014–2019',
      highlight: 'Top 3 rank in university finals',
    },
    {
      title: 'MS, Obstetrics & Gynaecology',
      institution:
        'Dr. D. Y. Patil Medical College, Hospital & Research Centre, Pune',
      period: '2020–2023',
      highlight: 'Postgraduate specialisation in women’s health & obstetrics',
    },
    {
      title: 'FMAS (Fellowship in Minimal Access Surgery)',
      institution: 'Association of Minimal Access Surgeons of India (AMASI)',
      period: '2024',
      highlight: 'Advanced minimally invasive surgical credential',
    },
  ],
  specialistTraining: [
    'Fellowship in Gynaecological Endoscopy, Lifeline Hospital, Adoor, Kerala',
    'Registrar, Apollo Hospitals, Jubilee Hills: laparoscopic, hysteroscopic and robotic gynaecological surgery (2024)',
    'ICOG endoscopy course (academic wing of FOGSI), All India 2nd rank (2025)',
    'Advanced Life Support in Obstetrics (ALSO), American Academy of Family Physicians (2023)',
    'Certified in obstetric and gynaecological ultrasound basics',
  ],
  experienceTimeline: [
    {
      role: 'Senior Registrar',
      hospital: 'KIMS Cuddles, Kondapur, Hyderabad',
      period: 'May 2025 – Present',
    },
    {
      role: 'Fellow in Gynaecological Endoscopy',
      hospital: 'Lifeline Hospital, Adoor, Kerala',
      period: '2025',
    },
    {
      role: 'Registrar (Laparoscopic, Hysteroscopic & Robotic Surgery)',
      hospital: 'Apollo Hospitals, Jubilee Hills, Hyderabad',
      period: '2024',
    },
    {
      role: 'Registrar',
      hospital: 'V. N. Desai Hospital, Mumbai',
      period: '2022–2023',
    },
    {
      role: 'Medical Intern',
      hospital: 'Bombay Hospital, Mumbai',
      period: '2018–2019',
    },
  ],
  memberships: [
    'Member, Federation of Obstetric and Gynaecological Societies of India (FOGSI)',
    'Lifetime Member, Indian Association of Gynaecological Endoscopists (IAGE)',
  ],
  researchAndPresentations: [
    'Published research on endometriosis, chronic pelvic pain, PCOS in pregnancy, abnormal uterine bleeding in perimenopausal women, and infection in preterm labour',
    'Video presentation on safe ureterolysis techniques, APAGE 2024',
    'Case presentation on robotic removal of a fibroid, ICOG Conference, Ahmedabad 2024',
    'Paper and poster presentations at Pune and Maharashtra gynaecology society meetings (2022)',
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
      'Reserved for clinic-approved women’s care or hygiene formulations supplied directly by Dr. P. Harshitha.',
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

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'periods-pain-hormones',
    number: '01',
    title: 'Periods, Pain and Hormones',
    intro:
      'Irregular, heavy or painful periods are common, but you don’t have to simply live with them. Most have a cause that can be found and treated gently.',
  },
  {
    id: 'pregnancy-care',
    number: '02',
    title: 'Pregnancy Care',
    intro:
      'From planning a pregnancy to the weeks after birth, calm and steady care through all nine months, with every step explained.',
  },
  {
    id: 'minimally-invasive-surgery',
    number: '03',
    title: 'Minimally Invasive Gynaecological Surgery',
    intro:
      'Keyhole surgery means smaller cuts, less pain and, for most women, a quicker return to normal life than open surgery. Dr. Harshitha will always discuss whether surgery is truly needed before recommending it.',
  },
  {
    id: 'wellness-prevention',
    number: '04',
    title: "Women's Wellness and Prevention",
    intro:
      'Small regular checks can catch problems early, often before you notice any symptoms.',
  },
];

export const CLINIC_SERVICES: ServiceItem[] = [
  // 01. Periods, Pain and Hormones (6 services)
  {
    id: 'pcos-pcod-care',
    categoryId: 'periods-pain-hormones',
    categoryLabel: 'Periods, Pain and Hormones',
    title: 'PCOS / PCOD Care',
    shortDescription:
      'Managing irregular periods, acne and weight changes with a plan that fits your life.',
    image: '/src/assets/images/service_pcos_pcod.jpg',
    imageAlt:
      'Female doctor discussing holistic PCOS and metabolic wellness care with a smiling patient',
    iconName: 'sparkles',
    overview:
      'Managing irregular periods, acne and weight changes with a plan that fits your life. Consultations focus on individualized symptom management, cycle regularity, and sustainable long-term well-being.',
    whatToExpect: [
      'Careful review of hormonal, cycle, and metabolic indicators',
      'Sustainable nutrition and daily habit counseling alongside medical care',
      'Supportive long-term monitoring tailored to personal goals',
    ],
  },
  {
    id: 'fibroids-cysts-menstrual-disorders',
    categoryId: 'periods-pain-hormones',
    categoryLabel: 'Periods, Pain and Hormones',
    title: 'Fibroids, Cysts and Menstrual Disorders',
    shortDescription:
      'Finding out why periods are irregular, heavy or painful, including fibroids and ovarian cysts, and treating the cause, with medicines first wherever they can work.',
    image: '/src/assets/images/service_uterine_health.jpg',
    imageAlt:
      'Gynaecologist reviewing pelvic ultrasound imaging with a patient in a quiet consultation room',
    iconName: 'calendar-heart',
    overview:
      'Finding out why periods are irregular, heavy or painful, including fibroids and ovarian cysts, and treating the cause, with medicines first wherever they can work.',
    whatToExpect: [
      'Cycle pattern review and symptom mapping',
      'Targeted ultrasound or laboratory assessment when clinically indicated',
      'Practical, step-by-step medical or minimally invasive options explained clearly',
    ],
  },
  {
    id: 'endometriosis-care',
    categoryId: 'periods-pain-hormones',
    categoryLabel: 'Periods, Pain and Hormones',
    title: 'Endometriosis Care',
    shortDescription:
      'Endometriosis is far more common than most women realise and often goes undiagnosed for years. Clear diagnosis and treatment to ease pain, with medicines first and keyhole surgery when needed.',
    image: '/src/assets/images/service_general_gynaecology.jpg',
    imageAlt:
      'Compassionate female gynaecologist consulting attentively with a patient on pelvic pain',
    iconName: 'heart-pulse',
    overview:
      'Endometriosis is far more common than most women realise and often goes undiagnosed for years. Clear diagnosis and treatment to ease pain, with medicines first and keyhole surgery when needed.',
    whatToExpect: [
      'Unhurried listening to pelvic pain patterns and symptom history',
      'Clear diagnostic evaluation and imaging review',
      'Balanced care starting with medical relief and keyhole surgery only when needed',
    ],
  },
  {
    id: 'hormonal-imbalance',
    categoryId: 'periods-pain-hormones',
    categoryLabel: 'Periods, Pain and Hormones',
    title: 'Hormonal Imbalance',
    shortDescription:
      'Testing and treatment for symptoms like missed periods, unwanted hair growth or mood changes.',
    image: '/src/assets/images/service_menstrual_health.jpg',
    imageAlt:
      'Doctor explaining hormonal test results and cycle notes with a patient in a sunlit room',
    iconName: 'stethoscope',
    overview:
      'Testing and treatment for symptoms like missed periods, unwanted hair growth or mood changes. Evaluations focus on identifying underlying endocrine or ovarian factors calmly and accurately.',
    whatToExpect: [
      'Comprehensive review of cycle history and hormonal symptoms',
      'Targeted blood panels and endocrine screening when indicated',
      'Clear, personalized treatment and follow-up plan',
    ],
  },
  {
    id: 'adolescent-health',
    categoryId: 'periods-pain-hormones',
    categoryLabel: 'Periods, Pain and Hormones',
    title: 'Adolescent Health',
    shortDescription:
      'Gentle, judgement-free care for teenagers’ first period concerns.',
    image: '/src/assets/images/service_preventive_healthcare.jpg',
    imageAlt:
      'Compassionate female doctor having a reassuring conversation in a warm, welcoming clinic',
    iconName: 'flower-2',
    overview:
      'Gentle, judgement-free care for teenagers’ first period concerns. Consultations create a safe, comfortable space for young women and parents to ask questions openly.',
    whatToExpect: [
      'Warm, reassuring conversation tailored to teenagers and young adults',
      'Guidance on normal cycle development, pain relief, and hygiene',
      'Supportive answers without unnecessary procedures',
    ],
  },
  {
    id: 'menopause-care',
    categoryId: 'periods-pain-hormones',
    categoryLabel: 'Periods, Pain and Hormones',
    title: 'Menopause Care',
    shortDescription:
      'Support for hot flashes, sleep, mood, bone health and other changes before and after menopause.',
    image: '/src/assets/images/service_menopause_management.jpg',
    imageAlt:
      'Middle-aged woman conversing comfortably with a compassionate female doctor in a sunlit clinic room',
    iconName: 'sun',
    overview:
      'Support for hot flashes, sleep, mood, bone health and other changes before and after menopause. Navigating midlife transitions requires empathetic listening and tailored guidance.',
    whatToExpect: [
      'Assessment of perimenopausal or menopausal symptoms',
      'Guidance on bone, cardiovascular, and pelvic floor wellness',
      'Individualized non-hormonal or medical management discussions',
    ],
  },

  // 02. Pregnancy Care (8 services)
  {
    id: 'preconception-genetic-counselling',
    categoryId: 'pregnancy-care',
    categoryLabel: 'Pregnancy Care',
    title: 'Preconception and Genetic Counselling',
    shortDescription:
      'Getting your body ready for pregnancy and understanding any inherited risks.',
    image: '/src/assets/images/service_reproductive_health.jpg',
    imageAlt:
      'Female doctor providing preconception and genetic counselling in a private clinic room',
    iconName: 'flower-2',
    overview:
      'Getting your body ready for pregnancy and understanding any inherited risks. Preconception visits review nutritional readiness, medical history, and genetic screening options calmly.',
    whatToExpect: [
      'Review of personal and family medical history',
      'Baseline health, folate, and vaccination readiness checks',
      'Clear guidance on carrier or genetic screening when indicated',
    ],
  },
  {
    id: 'antenatal-care',
    categoryId: 'pregnancy-care',
    categoryLabel: 'Pregnancy Care',
    title: 'Antenatal Care',
    shortDescription:
      'Regular check-ups through all nine months to keep you and your baby healthy.',
    image: '/src/assets/images/service_pregnancy_care.jpg',
    imageAlt:
      'Expectant mother smiling during a reassuring antenatal consultation with her obstetrician',
    iconName: 'baby',
    overview:
      'Regular check-ups through all nine months to keep you and your baby healthy. Every visit gives you time to ask questions and understand what to expect in each trimester.',
    whatToExpect: [
      'Trimester-by-trimester check-ups and wellness tracking',
      'Review of essential scans, blood tests, and nutrition',
      'Open conversation around birth planning and comfort',
    ],
  },
  {
    id: 'high-risk-obstetrics',
    categoryId: 'pregnancy-care',
    categoryLabel: 'Pregnancy Care',
    title: 'High-Risk Obstetrics',
    shortDescription:
      'Closer care and monitoring for pregnancies that need extra attention, such as with high blood pressure, diabetes or twins.',
    image: '/src/assets/images/service_uterine_health.jpg',
    imageAlt:
      'Obstetrician reviewing closer pregnancy monitoring results with an expectant mother',
    iconName: 'heart-pulse',
    overview:
      'Closer care and monitoring for pregnancies that need extra attention, such as with high blood pressure, diabetes or twins. Individualized follow-up keeps both mother and baby safe.',
    whatToExpect: [
      'Frequent maternal and fetal monitoring tailored to your condition',
      'Coordinated blood pressure, glucose, and growth tracking',
      'Clear birth-timing and hospital readiness planning',
    ],
  },
  {
    id: 'pregnancy-ultrasound-fetal-monitoring',
    categoryId: 'pregnancy-care',
    categoryLabel: 'Pregnancy Care',
    title: 'Pregnancy Ultrasound and Fetal Monitoring',
    shortDescription:
      'Scans and checks to follow your baby’s growth and wellbeing.',
    image: '/src/assets/images/service_womens_wellness_1796454544176.jpg',
    imageAlt:
      'Doctor reviewing fetal ultrasound growth charts on a clinical monitor with a patient',
    iconName: 'microscope',
    overview:
      'Scans and checks to follow your baby’s growth and wellbeing. Ultrasound findings are explained simply so you feel informed and reassured at every milestone.',
    whatToExpect: [
      'Scheduled dating, anomaly, and growth scan reviews',
      'Fetal heart rate and wellbeing assessments',
      'Clear explanation of every scan result in plain language',
    ],
  },
  {
    id: 'normal-delivery',
    categoryId: 'pregnancy-care',
    categoryLabel: 'Pregnancy Care',
    title: 'Normal Delivery',
    shortDescription:
      'Support for a safe, natural birth whenever it’s right for you and your baby.',
    image: '/src/assets/images/service_pregnancy_care.jpg',
    imageAlt:
      'Supportive antenatal consultation focused on safe, natural childbirth planning',
    iconName: 'baby',
    overview:
      'Support for a safe, natural birth whenever it’s right for you and your baby. Birth preferences and pain-relief options are discussed transparently ahead of labour.',
    whatToExpect: [
      'Birth-plan discussion and labour readiness guidance',
      'Supportive monitoring during labour for maternal and fetal safety',
      'Respectful, calm delivery room care',
    ],
  },
  {
    id: 'tolac-vbac',
    categoryId: 'pregnancy-care',
    categoryLabel: 'Pregnancy Care',
    title: 'TOLAC / VBAC',
    shortDescription:
      'A planned trial of labour for a normal delivery after a previous C-section, when it’s safe for you.',
    image: '/src/assets/images/service_general_gynaecology.jpg',
    imageAlt:
      'Doctor discussing safe VBAC and birth options openly with an expectant mother',
    iconName: 'shield-check',
    overview:
      'A planned trial of labour for a normal delivery after a previous C-section, when it’s safe for you. Eligibility, prior surgical records, and safety protocols are reviewed carefully.',
    whatToExpect: [
      'Thorough review of previous C-section records and uterine scar',
      'Balanced discussion of benefits, safety checks, and monitoring',
      'Preparedness for both vaginal birth and backup surgical support',
    ],
  },
  {
    id: 'vaccinations-in-pregnancy',
    categoryId: 'pregnancy-care',
    categoryLabel: 'Pregnancy Care',
    title: 'Vaccinations in Pregnancy',
    shortDescription:
      'Recommended vaccines such as Tdap and flu to protect you and your baby.',
    image: '/src/assets/images/service_preventive_healthcare.jpg',
    imageAlt:
      'Physician reviewing maternal vaccination schedule on a tablet with an expectant mother',
    iconName: 'shield-check',
    overview:
      'Recommended vaccines such as Tdap and flu to protect you and your baby. Timely antenatal immunizations pass protective antibodies to your newborn in the first months of life.',
    whatToExpect: [
      'Clear timing guidance for Tdap, flu, and routine maternal vaccines',
      'Review of immunization history and safety questions',
      'Structured vaccination schedule integrated into antenatal visits',
    ],
  },
  {
    id: 'postnatal-breastfeeding-support',
    categoryId: 'pregnancy-care',
    categoryLabel: 'Pregnancy Care',
    title: 'Postnatal and Breastfeeding Support',
    shortDescription:
      'Care for your recovery and help with breastfeeding after birth.',
    image: '/src/assets/images/service_womens_wellness_1796454544176.jpg',
    imageAlt:
      'Warm postnatal recovery and breastfeeding support consultation in a calm clinic',
    iconName: 'heart-pulse',
    overview:
      'Care for your recovery and help with breastfeeding after birth. Postnatal visits support physical healing, emotional wellbeing, and confident newborn feeding.',
    whatToExpect: [
      'Post-delivery healing, stitch, and pelvic floor recovery checks',
      'Practical breastfeeding latch, supply, and comfort support',
      'Postpartum nutrition, mood, and contraception guidance',
    ],
  },

  // 03. Minimally Invasive Gynaecological Surgery (6 services)
  {
    id: 'laparoscopic-hysterectomy',
    categoryId: 'minimally-invasive-surgery',
    categoryLabel: 'Minimally Invasive Gynaecological Surgery',
    title: 'Laparoscopic Hysterectomy',
    shortDescription:
      'Removal of the uterus through small keyhole cuts, when other treatments haven’t helped.',
    image: '/src/assets/images/service_laparoscopic_surgery.jpg',
    imageAlt:
      'Modern minimally invasive laparoscopic surgical suite for keyhole hysterectomy',
    iconName: 'microscope',
    overview:
      'Removal of the uterus through small keyhole cuts, when other treatments haven’t helped. Keyhole access allows less postoperative pain and a faster return to daily life.',
    whatToExpect: [
      'Review of prior medical treatments and imaging before recommending surgery',
      'Clear explanation of keyhole surgical steps and recovery timeline',
      'Attentive post-operative follow-up care',
    ],
  },
  {
    id: 'laparoscopic-myomectomy',
    categoryId: 'minimally-invasive-surgery',
    categoryLabel: 'Minimally Invasive Gynaecological Surgery',
    title: 'Laparoscopic Myomectomy',
    shortDescription:
      'Removal of fibroids while keeping the uterus, important for women who still want to have children.',
    image: '/src/assets/images/service_laparoscopic_surgery.jpg',
    imageAlt:
      'Precision laparoscopic suite for uterus-preserving fibroid surgery',
    iconName: 'microscope',
    overview:
      'Removal of fibroids while keeping the uterus, important for women who still want to have children. Precision keyhole techniques preserve uterine integrity while relieving fibroid symptoms.',
    whatToExpect: [
      'Detailed ultrasound or MRI mapping of fibroid size and location',
      'Fertility-preserving surgical planning explained clearly',
      'Guided recovery and future pregnancy timing advice',
    ],
  },
  {
    id: 'diagnostic-operative-hysteroscopy',
    categoryId: 'minimally-invasive-surgery',
    categoryLabel: 'Minimally Invasive Gynaecological Surgery',
    title: 'Diagnostic and Operative Hysteroscopy',
    shortDescription:
      'A thin camera passed gently through the vagina to look inside the uterus and treat problems like polyps, with no cuts.',
    image: '/src/assets/images/service_uterine_health.jpg',
    imageAlt:
      'Gynaecologist explaining hysteroscopic uterine evaluation and polyp removal',
    iconName: 'microscope',
    overview:
      'A thin camera passed gently through the vagina to look inside the uterus and treat problems like polyps, with no cuts. This incision-free approach offers rapid recovery.',
    whatToExpect: [
      'Direct visual evaluation of the uterine cavity with no external incisions',
      'Same-sitting removal of polyps, fibroids, or adhesions when found',
      'Quick discharge and minimal downtime',
    ],
  },
  {
    id: 'ovarian-cystectomy',
    categoryId: 'minimally-invasive-surgery',
    categoryLabel: 'Minimally Invasive Gynaecological Surgery',
    title: 'Ovarian Cystectomy',
    shortDescription:
      'Removal of an ovarian cyst while protecting healthy ovarian tissue.',
    image: '/src/assets/images/service_laparoscopic_surgery.jpg',
    imageAlt:
      'Minimally invasive laparoscopic suite for ovarian cystectomy',
    iconName: 'shield-check',
    overview:
      'Removal of an ovarian cyst while protecting healthy ovarian tissue. Keyhole surgery carefully removes problematic cysts while preserving ovarian reserve.',
    whatToExpect: [
      'Pre-operative ultrasound assessment to see if surgery is truly needed',
      'Gentle cyst removal designed to protect healthy ovarian tissue',
      'Clear post-operative recovery guidance',
    ],
  },
  {
    id: 'endometriosis-surgery',
    categoryId: 'minimally-invasive-surgery',
    categoryLabel: 'Minimally Invasive Gynaecological Surgery',
    title: 'Endometriosis Surgery',
    shortDescription:
      'Finding and removing endometriosis to relieve pain.',
    image: '/src/assets/images/service_laparoscopic_surgery.jpg',
    imageAlt:
      'High-definition laparoscopic suite for precise endometriosis surgery',
    iconName: 'heart-pulse',
    overview:
      'Finding and removing endometriosis to relieve pain. When medical therapy is not enough, targeted keyhole excision addresses deep lesions and restores comfort.',
    whatToExpect: [
      'Comprehensive pain and imaging review prior to surgery',
      'Careful laparoscopic identification and removal of endometriosis implants',
      'Long-term symptom prevention and follow-up plan',
    ],
  },
  {
    id: 'ectopic-pregnancy-management',
    categoryId: 'minimally-invasive-surgery',
    categoryLabel: 'Minimally Invasive Gynaecological Surgery',
    title: 'Ectopic Pregnancy Management',
    shortDescription:
      'Urgent, careful treatment when a pregnancy grows outside the uterus.',
    image: '/src/assets/images/service_general_gynaecology.jpg',
    imageAlt:
      'Compassionate, urgent medical consultation for ectopic pregnancy care',
    iconName: 'shield-check',
    overview:
      'Urgent, careful treatment when a pregnancy grows outside the uterus. Both medical and keyhole surgical options are managed promptly with sensitivity and close monitoring.',
    whatToExpect: [
      'Prompt ultrasound and hormone level evaluation',
      'Clear explanation of medical vs. keyhole surgical management',
      'Compassionate follow-up and future pregnancy guidance',
    ],
  },

  // 04. Women's Wellness and Prevention (6 services)
  {
    id: 'annual-gynaecological-checkup',
    categoryId: 'wellness-prevention',
    categoryLabel: "Women's Wellness and Prevention",
    title: 'Annual Gynaecological Checkup',
    shortDescription:
      'A yearly review of your reproductive health, tailored to your age.',
    image: '/src/assets/images/service_preventive_healthcare.jpg',
    imageAlt:
      'Physician reviewing annual gynaecological wellness checkup plan with a patient',
    iconName: 'stethoscope',
    overview:
      'A yearly review of your reproductive health, tailored to your age. Regular checkups help catch subtle changes early and keep your baseline wellness on track.',
    whatToExpect: [
      'Age-tailored reproductive, breast, and menstrual health review',
      'Screening schedule check and preventive blood work when needed',
      'Unhurried time for any health questions',
    ],
  },
  {
    id: 'cervical-cancer-screening',
    categoryId: 'wellness-prevention',
    categoryLabel: "Women's Wellness and Prevention",
    title: 'Cervical Cancer Screening',
    shortDescription:
      'Pap smear and HPV tests to detect early changes in the cervix.',
    image: '/src/assets/images/service_womens_wellness_1796454544176.jpg',
    imageAlt:
      'Calm women’s wellness room for cervical cancer screening guidance',
    iconName: 'shield-check',
    overview:
      'Pap smear and HPV tests to detect early changes in the cervix. Routine screening is quick, gentle, and one of the most effective ways to prevent cervical cancer.',
    whatToExpect: [
      'Gentle, private Pap smear and/or HPV testing',
      'Clear explanation of test intervals based on your age',
      'Prompt, plain-language follow-up on results',
    ],
  },
  {
    id: 'hpv-vaccination',
    categoryId: 'wellness-prevention',
    categoryLabel: "Women's Wellness and Prevention",
    title: 'HPV Vaccination',
    shortDescription:
      'Protection against the virus that causes most cervical cancers, ideally given at a young age.',
    image: '/src/assets/images/service_preventive_healthcare.jpg',
    imageAlt:
      'Doctor discussing preventive HPV vaccination protection with a patient',
    iconName: 'sparkles',
    overview:
      'Protection against the virus that causes most cervical cancers, ideally given at a young age. Vaccination guidance is tailored to adolescents and eligible adult women.',
    whatToExpect: [
      'Clear explanation of vaccine benefits and age-based dosing schedule',
      'Safe, comfortable vaccination administration',
      'Reminder plan for follow-up doses',
    ],
  },
  {
    id: 'premarital-counselling',
    categoryId: 'wellness-prevention',
    categoryLabel: "Women's Wellness and Prevention",
    title: 'Premarital Counselling',
    shortDescription:
      'A private, honest conversation about health, contraception and planning before marriage.',
    image: '/src/assets/images/service_reproductive_health.jpg',
    imageAlt:
      'Private, respectful premarital health counselling session with a female doctor',
    iconName: 'flower-2',
    overview:
      'A private, honest conversation about health, contraception and planning before marriage. Sessions offer clear, judgement-free medical guidance for individuals or couples.',
    whatToExpect: [
      'Confidential discussion on reproductive health and contraception',
      'Pre-marital health, genetic, and vaccination check guidance',
      'Open answers to questions in a welcoming setting',
    ],
  },
  {
    id: 'sexual-reproductive-health',
    categoryId: 'wellness-prevention',
    categoryLabel: "Women's Wellness and Prevention",
    title: 'Sexual and Reproductive Health',
    shortDescription:
      'Confidential advice on contraception, infections and other concerns.',
    image: '/src/assets/images/service_general_gynaecology.jpg',
    imageAlt:
      'Confidential sexual and reproductive health consultation in a calm clinic',
    iconName: 'heart-pulse',
    overview:
      'Confidential advice on contraception, infections and other concerns. Every visit prioritizes privacy, respect, and practical medical solutions.',
    whatToExpect: [
      'Private, non-judgmental conversation about your concerns',
      'Evidence-based contraception choices tailored to your needs',
      'Targeted testing and gentle treatment for infections',
    ],
  },
  {
    id: 'diet-lifestyle-guidance',
    categoryId: 'wellness-prevention',
    categoryLabel: "Women's Wellness and Prevention",
    title: 'Diet and Lifestyle Guidance',
    shortDescription:
      'Practical advice on food, exercise and habits that support hormonal and reproductive health.',
    image: '/src/assets/images/service_pcos_pcod.jpg',
    imageAlt:
      'Holistic diet and lifestyle consultation for women’s hormonal health',
    iconName: 'sun',
    overview:
      'Practical advice on food, exercise and habits that support hormonal and reproductive health. Guidance is realistic, culturally adaptable, and built around your daily routine.',
    whatToExpect: [
      'Practical meal, iron, calcium, and protein guidance',
      'Sustainable movement and sleep habits for hormonal balance',
      'Realistic adjustments tailored to your work and family routine',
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
      'Regular check-ins also evolve with you, shifting focus from cycle health in your twenties to family planning, perimenopause, and post-menopausal wellness over time.',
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
      'Diagnosis involves clinical criteria, not ultrasound appearance alone.',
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
      'Preventive healthcare is quiet by design, and it works best when you feel well. Routine screenings such as cervical cytology or HPV testing follow established intervals tailored to your medical profile.',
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
    id: 'heard-never-judged',
    number: '01',
    title: 'Heard, never judged',
    description: 'A calm, private space for every question.',
    iconName: 'heart-handshake',
  },
  {
    id: 'clear-at-every-step',
    number: '02',
    title: 'Clear at every step',
    description: 'Every diagnosis and decision explained simply.',
    iconName: 'message-circle-heart',
  },
  {
    id: 'honest-evidence-based-care',
    number: '03',
    title: 'Honest, evidence-based care',
    description: 'Medical management first. Surgery only when needed.',
    iconName: 'clipboard-list',
  },
];

export const CLINIC_CONTACT = {
  addressLine1: 'KIMS Cuddles',
  addressLine2: 'Kondapur, Hyderabad',
  phone: '+91 78931 21329',
  whatsappNumber: '+91 78931 21329',
  whatsappHref: 'https://wa.me/917893121329',
  telHref: 'tel:+917893121329',
  email: 'To be created',
  hours: 'Monday to Saturday, 10 am – 6 pm',
  sundayNote: 'Evening OPD: To be added once finalised',
  mapEmbedUrl:
    'https://www.google.com/maps?q=KIMS+Cuddles+Kondapur+Hyderabad&output=embed',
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
