// Types
export type CTA = {
  label: string;
  href: string;
};

export type ContentSection = {
  key: string;
  title: string;
  copy: string;
  anchor: string | null;
  ctas: CTA[];
};

export type NumberedItem = {
  number: string;
  title: string;
  body: string[];
};

export type TeamMember = {
  initials: string;
  name: string;
  role: string;
  details: string[];
  portrait?: string;
  portraitScale?: number;
  portraitOrigin?: string;
};

export type Programme = {
  id: string;
  date: string;
  title: string;
  type: string;
  description: string;
  format: string;
  href: string;
  image?: string;
  imageAlt?: string;
  badge?: string;
};

export type MembershipCategory = {
  number: string;
  title: string;
  eligibility: string;
  benefits: string[];
  cta: string;
};

export type ConferenceImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Conference = {
  slug: string;
  edition: string;
  title: string;
  date: string;
  dateTime: string;
  venue: string;
  summary: string;
  archiveNote: string;
  images: ConferenceImage[];
};

// Brand
export const brand = 'International Society for Functional & Precision Wellness';
export const brandShort = 'ISFPW';

// Navigation
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Pillars', href: '/pillars' },
  { label: 'Education', href: '/education' },
  { label: 'Events', href: '/events' },
  { label: 'Membership', href: '/membership' },
  { label: 'Contact', href: '/contact' },
];

// Contact Channels
export const contactChannels = {
  phone: '+91 82206 72155',
  email: 'Isfpaw@gmail.com',
  whatsappUrl:
    'https://wa.me/918220672155?text=Hello%20ISFPW%2C%20I%20would%20like%20to%20connect%20regarding%20membership%2C%20events%20and%20programmes.',
  emailUrl:
    'mailto:Isfpaw@gmail.com?subject=ISFPW%20Enquiry%20%E2%80%94%20Membership%2C%20Education%20%26%20Collaboration',
};

// Membership Form URL
export const membershipFormUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLScxCKjiV6xuCRuwgnvRHjVT-yH7jPGlqJWT5xeeIxG3LJ359g/viewform';

// Form validation and options
export const categories = [
  'Student Member',
  'Associate Member',
  'Full Member',
  'Institutional Member',
];

export const topics = [
  'Membership',
  'Education',
  'Research',
  'Collaboration',
];

export function contactEnquiryUrl(values: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): string {
  const text = [
    'ISFPW enquiry',
    '',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Topic: ${values.topic.trim()}`,
    '',
    values.message.trim(),
  ].join('\n');
  return `https://wa.me/918220672155?text=${encodeURIComponent(text)}`;
}

export function validateForm(
  kind: 'membership' | 'contact',
  values: Record<string, string>
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!values.name?.trim()) errors.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email?.trim() ?? '')) {
    errors.email = 'Enter a valid email address.';
  }
  if (kind === 'membership') {
    if (!values.profession?.trim()) {
      errors.profession = 'Enter your profession or speciality.';
    }
    if (!categories.includes(values.tier)) {
      errors.tier = 'Choose a membership category.';
    }
  } else {
    if (!topics.includes(values.topic)) {
      errors.topic = 'Choose an enquiry topic.';
    }
    if (!values.message?.trim()) {
      errors.message = 'Enter your enquiry.';
    }
  }
  for (const [key, value] of Object.entries(values)) {
    if (value.length > (key === 'message' ? 3000 : 200)) {
      errors[key] = 'This field is too long.';
    }
  }
  return errors;
}

// Home Page Content
export const homeContent = {
  hero: {
    eyebrow: 'INTERNATIONAL SOCIETY FOR FUNCTIONAL & PRECISION WELLNESS',
    headline: 'The Future of Healthcare',
    headlineEmphasis: 'Is Personal.',
    lead: 'Advancing the science of functional medicine, nutrition and genomics to shape a more proactive, personalised and evidence-informed approach to preventive healthcare.',
    ctas: [
      { label: 'Explore Our Mission', href: '/about' },
      { label: 'Join the Community →', href: '/membership' },
    ],
    topics: [
      'FUNCTIONAL MEDICINE',
      'PRECISION NUTRITION',
      'GENOMICS',
      'PREVENTIVE HEALTHCARE',
      'CLINICAL RESEARCH',
    ],
  },
  why: {
    quote: 'Redefining prevention through the science of individuality.',
    paragraphs: [
      'Health is influenced by more than symptoms alone. Genetics, nutrition, metabolism, lifestyle, environmental exposures and the interconnected systems of the body all contribute to individual health outcomes.',
      'The International Society for Functional & Precision Wellness brings these disciplines into a shared scientific conversation. We aim to foster collaboration among healthcare professionals, researchers, educators and innovators to advance approaches that support earlier risk awareness, individualised health strategies and lifelong wellbeing.',
      'Our focus is to bridge scientific discovery and responsible clinical application, helping shape the next generation of preventive healthcare.',
    ],
  },
  pillars: [
    {
      number: '01',
      title: 'Functional Medicine',
      lead: 'Understanding the interconnected systems of health',
      body: 'Explore systems-based approaches to health that consider underlying contributors, physiological function, lifestyle and environmental influences alongside conventional clinical assessment.',
      image: '/images/source-0.jpg',
      alt: 'Functional Medicine',
    },
    {
      number: '02',
      title: 'Precision Nutrition',
      lead: 'Moving beyond one-size-fits-all nutrition',
      body: 'Advance research and education in personalised nutrition, metabolic health, nutritional genomics and evidence-informed dietary strategies tailored to individual needs.',
      image: '/images/source-1.jpg',
      alt: 'Precision Nutrition',
    },
    {
      number: '03',
      title: 'Genomics & Precision Wellness',
      lead: 'Connecting biological insights with preventive strategies',
      body: 'Promote responsible applications of genomics, biomarkers, bioinformatics and emerging precision-health research to support informed, individualised approaches to health and wellbeing.',
      image: '/images/source-2.jpg',
      alt: 'Genomics & Precision Wellness',
    },
  ],
  mission: [
    {
      number: '01',
      title: 'Professional Education',
      body: 'Support lifelong learning through scientific seminars, webinars, workshops and interdisciplinary knowledge exchange.',
    },
    {
      number: '02',
      title: 'Research & Innovation',
      body: 'Encourage collaborative research, responsible innovation and translation of scientific evidence into practice.',
    },
    {
      number: '03',
      title: 'Global Collaboration',
      body: 'Connect clinicians, scientists, nutrition experts and healthcare innovators across disciplines and regions.',
    },
    {
      number: '04',
      title: 'Preventive Health',
      body: 'Promote informed approaches to early risk awareness, health optimisation and lifelong wellbeing.',
    },
  ],
  audience: {
    eyebrow: 'WHO WE SERVE',
    title: 'A multidisciplinary community united by science.',
    lead: 'ISFPW is designed to bring together a multidisciplinary community of professionals united by a shared commitment to advancing preventive healthcare.',
    items: [
      { number: '01', label: 'Physicians and clinicians' },
      { number: '02', label: 'Clinical geneticists and genetic counsellors' },
      { number: '03', label: 'Nutritionists and dietitians' },
      { number: '04', label: 'Functional medicine and preventive healthcare practitioners' },
      { number: '05', label: 'Biomedical scientists and researchers' },
      { number: '06', label: 'Healthcare educators, innovators and institutional partners' },
    ],
  },
  vision: {
    eyebrow: 'BE PART OF THE CONVERSATION SHAPING PRECISION WELLNESS.',
    title: 'One scientific community. Multiple disciplines. A shared vision for better health.',
    paragraphs: [
      'We believe the next era of preventive healthcare will be shaped by collaboration across disciplines, stronger scientific literacy and responsible use of individual biological information.',
      'ISFPW seeks to contribute to that future by creating opportunities for knowledge exchange, professional development, research collaboration and international dialogue.',
    ],
    ctas: [
      { label: 'Explore Membership', href: '/membership' },
      { label: 'Partner With ISFPW', href: '/contact' },
    ],
  },
};

// About Page Content
export const aboutContent = {
  hero: {
    eyebrow: 'ABOUT ISFPW',
    title: 'Advancing an Integrated Vision of Health',
    lead: 'The International Society for Functional & Precision Wellness is envisioned as a multidisciplinary scientific society dedicated to advancing the integration of functional medicine, nutrition science and genomics in preventive healthcare.',
    image: '/images/conference-auditorium-audience.jpg',
    imageAlt: 'ISFPW international scientific community',
  },
  founding: {
    eyebrow: 'OUR FOUNDING VISION',
    paragraphs: [
      'The International Society for Functional & Precision Wellness (ISFPW) was founded on a conviction that the future of healthcare lies not in treating disease after it emerges, but in understanding the unique biological, nutritional and environmental factors that shape each individual\'s health trajectory.',
      'Established to serve as a global home for professionals working at the intersection of functional medicine, precision nutrition and genomics, ISFPW brings together clinicians, researchers, educators and innovators who share a commitment to evidence-informed, personalised approaches to health and wellbeing.',
      'We are guided by the belief that scientific rigour and clinical compassion are not in tension — they are complementary. Our work is grounded in peer-reviewed science, responsible innovation and a deep respect for the complexity of human biology.',
    ],
  },
  statements: {
    mission: {
      label: 'MISSION',
      text: 'To advance the science and practice of functional and precision wellness by fostering education, research and collaboration across disciplines and borders.',
    },
    vision: {
      label: 'VISION',
      text: 'A world in which personalised, preventive and evidence-informed healthcare is accessible to all — guided by the best available science and delivered with clinical excellence.',
    },
  },
  values: [
    {
      number: '01',
      title: 'Scientific Rigour',
      body: 'We uphold the highest standards of evidence in all our educational and research activities.',
    },
    {
      number: '02',
      title: 'Clinical Compassion',
      body: 'We believe that science must be guided by a deep respect for the individuals it serves.',
    },
    {
      number: '03',
      title: 'Interdisciplinary Collaboration',
      body: 'We bring together diverse disciplines in the shared pursuit of better health outcomes.',
    },
    {
      number: '04',
      title: 'Responsible Innovation',
      body: 'We embrace emerging science while maintaining a commitment to ethical and responsible application.',
    },
    {
      number: '05',
      title: 'Global Perspective',
      body: 'We recognise that the challenges of preventive health are universal and require global solutions.',
    },
    {
      number: '06',
      title: 'Equitable Access',
      body: 'We are committed to ensuring that the benefits of precision and functional medicine reach all communities.',
    },
  ],
  team: [
    {
      initials: 'DJ',
      name: 'Dr Janani Dakshina Moorthy',
      role: 'Co-Founder & President, ISFPW',
      details: ['Clinical Geneticist', 'Director, Geneaura'],
      portrait: '/images/team/Janani.jpeg',
      portraitScale: 1.75,
      portraitOrigin: '50% 0%',
    },
    {
      initials: 'MP',
      name: 'Ms. PM. Sneha',
      role: 'Co-Founder & Vice President, ISFPW',
      details: ['Functional Nutritionist', 'Founder, SIHA Wellness / The Daily Rituals'],
      portrait: '/images/team/Sneha.jpeg',
      portraitScale: 2.7,
      portraitOrigin: '52% 54%',
    },
    {
      initials: 'MP',
      name: 'Ms. Preethi Sundar, CGC',
      role: 'Secretary & Treasurer, ISFPW',
      details: ['Senior Genetic Counselor', 'Gene Aura'],
      portrait: '/images/team/Preethi.jpeg',
      portraitScale: 2.1,
      portraitOrigin: '50% 50%',
    },
    {
      initials: 'MK',
      name: 'Ms. K.B. Gayathri',
      role: 'Head of Outreach & Collaborations, ISFPW',
      details: ['Clinical Dietitian & Certified Functional Nutritionist'],
      portrait: '/images/team/Gayathri.jpeg',
      portraitScale: 3,
      portraitOrigin: '72% 40%',
    },
    {
      initials: 'MP',
      name: 'Ms. Priyadharshini Krishnan',
      role: 'Head of Research & Social Media, ISFPW',
      details: ['Lead Genetic Counselor', 'Gene Aura'],
      portrait: '/images/team/Priya.jpeg',
      portraitScale: 1.75,
      portraitOrigin: '52% 16%',
    },
    {
      initials: 'DA',
      name: 'Dr Akshai D Kolagani',
      role: 'Honorary Vice President, ISFPW',
      details: ['MBBS DA'],
      portrait: '/images/team/Akshai.png',
      portraitScale: 1.4,
      portraitOrigin: '52% 42%',
    },
  ],
  activities: [
    {
      number: '01',
      title: 'Advance Scientific Knowledge',
      body: 'We support and disseminate research that advances the evidence base for functional medicine, precision nutrition and genomics in clinical practice.',
    },
    {
      number: '02',
      title: 'Educate Professionals',
      body: 'We provide rigorous, evidence-informed education for clinicians, researchers and allied health professionals through seminars, workshops and certificate programmes.',
    },
    {
      number: '03',
      title: 'Build Global Community',
      body: 'We connect professionals across disciplines and borders, fostering collaboration and the exchange of knowledge and best practice.',
    },
    {
      number: '04',
      title: 'Shape the Future of Prevention',
      body: 'We engage with policymakers, institutions and industry to promote the responsible integration of precision and functional medicine into preventive healthcare systems.',
    },
  ],
  invitation: {
    title: 'Become part of a global community advancing the future of personalised, preventive health.',
    ctas: [
      { label: 'Join ISFPW', href: '/membership' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
};

// Pillars Page Content
export const pillarsContent = {
  hero: {
    eyebrow: 'SCIENTIFIC PILLARS',
    title: 'Three Disciplines. One Integrated Vision.',
    lead: 'ISFPW is built on three interconnected scientific pillars that together form the foundation of a more personalised, proactive and evidence-informed approach to preventive healthcare.',
    links: [
      { number: '01', label: 'Functional Medicine', href: '/pillars#functional-medicine' },
      { number: '02', label: 'Precision Nutrition', href: '/pillars#precision-nutrition' },
      { number: '03', label: 'Genomics & Precision Wellness', href: '/pillars#genomics-precision-wellness' },
    ],
  },
  chapters: [
    {
      id: 'functional-medicine',
      number: '01',
      title: 'Functional Medicine',
      lead: 'Understanding the interconnected systems of health',
      paragraphs: [
        'Functional medicine is a systems-oriented approach to healthcare that seeks to identify and address the underlying contributors to disease and dysfunction, rather than focusing solely on the management of symptoms.',
        'Rather than treating isolated symptoms, functional medicine examines the complex interactions between genetics, environment, lifestyle, nutrition and physiological systems. It recognises that the same disease may have different root causes in different individuals, and that the same underlying imbalance may manifest as different conditions.',
        'ISFPW supports the advancement of functional medicine through scientific education, collaborative research and the development of evidence-informed frameworks that can be responsibly integrated into clinical practice.',
        'Our work in this pillar encompasses systems biology, the gut-brain axis, hormonal health, immune function, metabolic health and the role of environmental exposures in shaping long-term health outcomes.',
      ],
      focusTitle: 'KEY FOCUS AREAS',
      focuses: [
        { number: '01', text: 'Systems biology and physiological interconnection' },
        { number: '02', text: 'Root-cause assessment and clinical investigation' },
        { number: '03', text: 'Gut microbiome and digestive health' },
        { number: '04', text: 'Hormonal and endocrine health' },
        { number: '05', text: 'Immune function and inflammatory pathways' },
        { number: '06', text: 'Environmental and lifestyle contributors to disease' },
      ],
      image: '/images/source-3.jpg',
      imageAlt: 'Functional Medicine',
    },
    {
      id: 'precision-nutrition',
      number: '02',
      title: 'Precision Nutrition',
      lead: 'Moving beyond one-size-fits-all nutrition',
      paragraphs: [
        'Precision nutrition recognises that individual responses to food, nutrients and dietary patterns are shaped by a complex interplay of genetics, metabolism, microbiome composition, lifestyle and environmental factors.',
        'Conventional dietary guidelines are designed for populations, not individuals. Precision nutrition moves beyond this paradigm by integrating biological, behavioural and contextual data to develop nutritional strategies tailored to the unique needs of each person.',
        'ISFPW advances research and education in nutritional genomics, metabolic phenotyping, microbiome science and the clinical application of personalised dietary interventions. We aim to bridge the gap between emerging nutritional science and responsible, evidence-informed clinical practice.',
        'Our work in this pillar spans the full spectrum from basic nutritional biochemistry to the clinical translation of precision dietary strategies for metabolic health, chronic disease prevention and performance optimisation.',
      ],
      focusTitle: 'KEY FOCUS AREAS',
      focuses: [
        { number: '01', text: 'Nutritional genomics and nutrigenomics' },
        { number: '02', text: 'Metabolic phenotyping and biomarker assessment' },
        { number: '03', text: 'Microbiome science and dietary modulation' },
        { number: '04', text: 'Personalised dietary intervention design' },
        { number: '05', text: 'Metabolic health and chronic disease prevention' },
        { number: '06', text: 'Clinical translation of nutritional research' },
      ],
      image: '/images/source-4.jpg',
      imageAlt: 'Precision Nutrition',
    },
    {
      id: 'genomics-precision-wellness',
      number: '03',
      title: 'Genomics & Precision Wellness',
      lead: 'Connecting biological insights with preventive strategies',
      paragraphs: [
        'Genomics and precision wellness represent the frontier of personalised healthcare — using individual biological data to inform proactive, targeted strategies for health optimisation and disease prevention.',
        'Advances in genomics, epigenomics, proteomics and bioinformatics are transforming our understanding of individual health risk, biological ageing and the mechanisms underlying chronic disease. Precision wellness applies these insights to support informed, proactive approaches to health.',
        'ISFPW promotes responsible applications of genomic and precision health technologies in clinical and research settings. We are committed to ensuring that the translation of these advances is guided by scientific rigour, ethical responsibility and a commitment to equitable access.',
        'Our work in this pillar encompasses genetic risk assessment, epigenetic health markers, pharmacogenomics, biological age measurement and the integration of multi-omic data into personalised wellness strategies.',
      ],
      focusTitle: 'KEY FOCUS AREAS',
      focuses: [
        { number: '01', text: 'Genetic risk assessment and interpretation' },
        { number: '02', text: 'Epigenomics and biological age markers' },
        { number: '03', text: 'Pharmacogenomics and personalised therapeutics' },
        { number: '04', text: 'Multi-omic data integration' },
        { number: '05', text: 'Bioinformatics and precision health analytics' },
        { number: '06', text: 'Ethical and equitable applications of genomic science' },
      ],
      image: '/images/source-5.jpg',
      imageAlt: 'Genomics & Precision Wellness',
    },
  ],
  integration: {
    title: 'The Power of Integration',
    paragraphs: [
      'While each pillar represents a distinct scientific discipline, the true power of ISFPW\'s approach lies in their integration. Functional medicine provides the clinical framework; precision nutrition addresses the dietary and metabolic dimension; genomics and precision wellness contribute the biological blueprint.',
      'Together, these three pillars enable a more complete picture of individual health — one that is proactive rather than reactive, personalised rather than generic, and grounded in the best available scientific evidence.',
    ],
  },
  invitation: {
    title: 'Explore our education programmes and research initiatives across all three pillars.',
    ctas: [
      { label: 'Education & Research', href: '/education' },
      { label: 'Join ISFPW', href: '/membership' },
    ],
  },
};

// Education Page Content
export const educationContent = {
  hero: {
    eyebrow: 'EDUCATION & RESEARCH',
    title: 'Building the Evidence Base for Personalised Health',
    lead: 'ISFPW advances professional knowledge and scientific understanding through rigorous education programmes, collaborative research initiatives and the dissemination of evidence-informed insights across the global health community.',
    image: '/images/source-6.jpg',
    imageAlt: 'ISFPW education seminar healthcare professionals',
  },
  formats: [
    {
      number: '01',
      mode: 'In-person & Online',
      duration: 'Half-day to full-day',
      title: 'Scientific Seminars',
      body: 'In-depth seminars led by leading experts in functional medicine, precision nutrition and genomics. Designed for practitioners seeking rigorous, evidence-based continuing professional development.',
    },
    {
      number: '02',
      mode: 'Online',
      duration: '60–90 minutes',
      title: 'Webinar Series',
      body: 'Regular live and on-demand webinars covering emerging research, clinical applications and scientific debates across our three core pillars. Accessible to members worldwide.',
    },
    {
      number: '03',
      mode: 'In-person',
      duration: '1–2 days',
      title: 'Workshops & Masterclasses',
      body: 'Intensive small-group workshops providing hands-on learning in areas such as nutritional genomics, functional assessment protocols, and the clinical interpretation of precision health data.',
    },
    {
      number: '04',
      mode: 'Online & Blended',
      duration: '6–12 weeks',
      title: 'Certificate Programmes',
      body: 'Structured learning pathways leading to ISFPW certificates of completion in functional medicine foundations, precision nutrition science and genomics in clinical practice.',
    },
  ],
  research: {
    title: 'Research & Collaboration',
    lead: 'ISFPW facilitates and supports collaborative research that advances the scientific evidence base for functional and precision medicine. We connect researchers, clinicians and institutions across disciplines and borders.',
    items: [
      {
        title: 'Collaborative Research Initiatives',
        body: 'We facilitate multi-institutional research projects that bring together scientists and clinicians to investigate the mechanisms and clinical applications of functional and precision medicine approaches.',
      },
      {
        title: 'Research Grants & Funding',
        body: 'ISFPW supports early-career and established researchers through grant programmes and funding partnerships aimed at advancing high-quality, peer-reviewed research in our core scientific areas.',
      },
      {
        title: 'Publications & White Papers',
        body: 'We publish scientific white papers, position statements and evidence reviews that synthesise current research and provide guidance for clinicians and policymakers working in precision and functional health.',
      },
      {
        title: 'Research Network',
        body: 'Our global research network connects investigators across institutions and disciplines, facilitating data sharing, collaborative study design and the translation of research findings into clinical practice.',
      },
    ],
    image: '/images/source-7.jpg',
    imageAlt: 'ISFPW research collaboration',
  },
  invitation: {
    title: 'Stay informed about upcoming education programmes and research opportunities.',
    body: 'ISFPW members receive priority access to all education programmes, research publications and webinar recordings. Join our global community to advance your professional knowledge.',
    ctas: [
      { label: 'Explore Membership', href: '/membership' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
};

// Membership Page Content
export const membershipContent = {
  hero: {
    eyebrow: 'MEMBERSHIP',
    title: 'Join ISFPW',
    lead: 'Be part of a growing global network of clinicians, researchers, educators and health innovators shaping the future of personalised, preventive healthcare.',
    image: '/images/community-membership-gathering.jpg',
    imageAlt: 'ISFPW community membership gathering',
  },
  why: {
    eyebrow: 'WHY JOIN ISFPW',
    paragraphs: [
      'Membership in ISFPW connects you with a global community of professionals who share your commitment to advancing the science and practice of functional and precision wellness.',
      'Whether you are a clinician seeking continuing education, a researcher looking for collaboration, or an innovator exploring new approaches to preventive health, ISFPW membership provides the platform, resources and network to support your professional growth.',
    ],
  },
  benefits: [
    {
      title: 'Professional Education',
      body: 'Priority access to all ISFPW seminars, webinars, workshops and certificate programmes at member rates.',
    },
    {
      title: 'Research Network',
      body: 'Join our global network of researchers and clinicians working to advance the evidence base for functional and precision wellness.',
    },
    {
      title: 'Scientific Publications',
      body: 'Access to ISFPW white papers, evidence reviews, position statements and member-exclusive research updates.',
    },
    {
      title: 'Community & Networking',
      body: 'Connect with peers, mentors and collaborators across disciplines and regions through events, forums and online channels.',
    },
    {
      title: 'Recognition & Credentials',
      body: 'Receive ISFPW membership credentials and certificates of participation for all completed education programmes.',
    },
    {
      title: 'Global Impact',
      body: 'Contribute to the development of evidence-informed frameworks for the responsible integration of precision and functional medicine.',
    },
  ],
  categories: [
    {
      number: '01',
      title: 'Student Member',
      eligibility:
        'Open to undergraduate and postgraduate students in medicine, nutrition, genetics, allied health and related disciplines.',
      benefits: [
        'Access to ISFPW webinars and online resources',
        'Student rates for all education programmes',
        'Membership certificate and student ID',
        'Access to the ISFPW student community network',
      ],
      cta: 'Apply as Student Member',
    },
    {
      number: '02',
      title: 'Associate Member',
      eligibility:
        'Open to early-career professionals, allied health practitioners and individuals with a professional interest in functional and precision wellness.',
      benefits: [
        'Full access to ISFPW webinars and online resources',
        'Member rates for all education programmes',
        'Access to ISFPW research publications and white papers',
        'Networking and collaboration opportunities',
      ],
      cta: 'Apply as Associate Member',
    },
    {
      number: '03',
      title: 'Full Member',
      eligibility:
        'Open to qualified physicians, clinical geneticists, nutritionists, researchers and established practitioners in functional and precision health.',
      benefits: [
        'All Associate Member benefits',
        'Priority registration for workshops and masterclasses',
        'Eligibility to contribute to ISFPW publications and research',
        'Voting rights and participation in ISFPW governance',
      ],
      cta: 'Apply as Full Member',
    },
    {
      number: '04',
      title: 'Institutional Member',
      eligibility:
        'Open to hospitals, universities, research institutions and organisations with an interest in functional and precision wellness.',
      benefits: [
        'Institutional access to all ISFPW education programmes',
        'Collaborative research opportunities and project partnerships',
        'Institutional recognition on the ISFPW website and publications',
        'Dedicated institutional liaison and support',
      ],
      cta: 'Apply as Institutional Member',
    },
  ],
  application: {
    title: 'Apply for Membership',
    lead: 'Complete the Google Form to submit your membership application. Our team will review your application and respond within 5–7 working days.',
  },
  questions: {
    title: 'Have Questions?',
    lead: 'Our membership team is here to help. Contact us for any questions about membership categories, benefits or the application process.',
  },
};

// Events Content & Conferences
export const eventsContent = {
  hero: {
    eyebrow: 'Education & Research',
    title: 'Events & Conferences',
    lead: 'Discover ISFPW conferences and upcoming programmes in preventive and integrative wellness.',
  },
};

export const conferences: Conference[] = [
  {
    slug: 'preventive-integrative-wellness-2025',
    edition: 'First conference',
    title: 'Preventive and Integrative Wellness – From Risk Reduction to Resilient Health',
    date: '1 November 2025',
    dateTime: '2025-11-01',
    venue: 'Sri Ramachandra Institute of Higher Education & Research, Chennai',
    summary:
      "ISFPW's first conference brought together talks on metabolic health, nutrition, genomics and functional medicine, with a focus on preventive and integrative approaches to wellbeing.",
    archiveNote:
      'This is an archive of a past conference. Registration information and contact details visible in the original artwork are historical and are not active.',
    images: [
      {
        src: '/assets/first_conference/WhatsApp%20Image%202026-10-12%20at%207.59.04%20PM.jpeg',
        alt: "Poster for ISFPW's first conference",
        caption: 'The original conference poster',
      },
      {
        src: '/assets/first_conference/WhatsApp%20Image%202026-10-12%20at%207.59.09%20PM.jpeg',
        alt: 'About ISFPW and the conference organizing committee',
        caption: 'About the society and organizing committee',
      },
      {
        src: '/assets/first_conference/WhatsApp%20Image%202026-10-12%20at%207.59.17%20PM.jpeg',
        alt: 'Conference speaker portraits',
        caption: 'Speakers and conference supporters',
      },
      {
        src: '/assets/first_conference/WhatsApp%20Image%202026-10-12%20at%207.59.22%20PM.jpeg',
        alt: 'The conference agenda',
        caption: 'The conference agenda',
      },
    ],
  },
  {
    slug: 'preventive-integrative-wellness-2026',
    edition: 'Second conference',
    title: '2nd Annual Conference on Preventive and Integrative Wellness',
    date: '30 & 31 October 2026',
    dateTime: '2026-10-30',
    venue: 'PSG College of Arts & Science (PSGCAS), Coimbatore',
    summary:
      "ISFPW's 2nd flagship conference in association with PSG College of Arts & Science (PSGCAS), Coimbatore. Two days of keynote lectures, scientific symposia, clinical masterclasses in functional health, and clinician networking.",
    archiveNote: 'Upcoming flagship event. Registrations and abstract submissions are open.',
    images: [
      {
        src: '/assets/second_conference/WhatsApp%20Image%202026-10-13%20at%209.37.57%20PM.jpeg',
        alt: '2nd Annual Conference ISFPW 2026 Official Poster',
        caption: 'Official 2nd Conference Announcement Poster',
      },
      {
        src: '/assets/second_conference/WhatsApp%20Image%202026-10-13%20at%209.38.01%20PM.jpeg',
        alt: 'Pre-conference workshops schedule',
        caption: 'Pre-Conference Workshops Schedule',
      },
      {
        src: '/assets/second_conference/WhatsApp%20Image%202026-10-13%20at%209.38.02%20PM.jpeg',
        alt: 'Organizing committee and Day 1 program',
        caption: 'Organizing Committee & Day 1 Public Event',
      },
      {
        src: '/assets/second_conference/WhatsApp%20Image%202026-10-13%20at%209.38.02%20PM%20(1).jpeg',
        alt: 'Day 2 scientific sessions agenda',
        caption: 'Day 2 Scientific Sessions & Panel Discussions',
      },
      {
        src: '/assets/second_conference/WhatsApp%20Image%202026-10-13%20at%209.38.03%20PM.jpeg',
        alt: 'Conference speakers and faculty',
        caption: 'Keynote Speakers & Scientific Faculty',
      },
      {
        src: '/assets/second_conference/WhatsApp%20Image%202026-10-13%20at%209.38.04%20PM.jpeg',
        alt: 'Registration categories and fees',
        caption: 'Registration Categories & Fee Structure',
      },
    ],
  },
];

export const programmes: Programme[] = [
  {
    id: 'programme-second-conference-2026',
    date: 'October 30 & 31, 2026',
    title: '2nd Annual Conference ISFPW 2026: Preventive and Integrative Wellness',
    type: 'Conference',
    description:
      'In association with PSG College of Arts & Science (PSGCAS), Coimbatore. Flagship two-day conference featuring international keynotes, scientific symposiums, masterclasses in functional health, and clinician networking.',
    format: 'In-Person 2-Day Conference & Workshop · PSGCAS, Coimbatore',
    href: '/events/preventive-integrative-wellness-2026/',
    image: '/assets/second_conference/WhatsApp%20Image%202026-10-13%20at%209.37.57%20PM.jpeg',
    imageAlt: '2nd Annual Conference ISFPW 2026 Official Poster at PSGCAS Coimbatore',
    badge: '2nd Conference',
  },
  {
    id: 'programme-1',
    date: 'February 2027',
    title: 'Foundations of Functional Medicine',
    type: 'Certificate Programme',
    description:
      'A structured introduction to the principles, frameworks and clinical applications of functional medicine for healthcare professionals.',
    format: 'Online · 8 weeks',
    href: '/membership',
  },
  {
    id: 'programme-2',
    date: 'March 2027',
    title: 'Nutritional Genomics in Clinical Practice',
    type: 'Workshop',
    description:
      'An intensive workshop exploring the clinical interpretation and application of nutrigenomic data in personalised dietary planning.',
    format: 'In-person · 2 days',
    href: '/membership',
  },
  {
    id: 'programme-3',
    date: 'April 2027',
    title: 'Precision Wellness: From Data to Practice',
    type: 'Seminar',
    description:
      'A scientific seminar examining how multi-omic data, wearable technology and biomarker assessment can be integrated into preventive health practice.',
    format: 'Online · Half-day',
    href: '/membership',
  },
  {
    id: 'programme-4',
    date: 'May 2027',
    title: 'The Gut-Brain Axis: Clinical Implications',
    type: 'Webinar',
    description:
      'A live webinar exploring the latest research on the gut-brain connection and its relevance for functional and integrative clinical practice.',
    format: 'Online · 90 minutes',
    href: '/membership',
  },
];

// Pre-Conference Workshop Content
export const preConferenceContent = {
  title: 'The Genomic Plate',
  subtitle: 'Personalizing Anti-Inflammatory Nutrition Through Nutrigenetics',
  tagline: 'Understand Your Genes · Decode Your Nutrition · Build a Healthier You',
  partner: 'ISFPW · PSG · GENEAURA',
  date: '30 October 2026 (Friday)',
  time: '1:30 PM – 5:00 PM',
  venue: 'PSG College, Coimbatore',
  recognition: 'Certificate for Participants',
  lead: 'Discover how nutrigenomics uncovers the deep interaction between genes, nutrition, metabolism, and inflammation — and master the clinical science behind tailored anti-inflammatory nutrition.',
  speaker: {
    name: 'Dr. Janani Dhakshina Moorthy',
    role: 'Clinical Geneticist & Longevity Expert',
    initials: 'JD',
    credentials: [
      'PhD & NPDF, IIT Madras',
      'Certified Genetic Counselor (BGCI Level II)',
      'Functional Nutritionist & Women Scientist',
    ],
    quote: "Bridging genetics, nutrition and women's health for a healthier future.",
  },
  highlights: [
    'Fundamentals of Nutrigenomics & Nutrigenetics',
    'Understanding Nutrition & Inflammation',
    'The Science of Anti-Inflammatory Nutrition',
    'Gene-Diet Interactions & Personalized Nutrition',
    'Interpreting Nutrigenomics Reports',
    'Interactive, Case-Based Learning',
    'From Genetic Insights to the Personalized Plate',
    'Evidence-Based Precision Nutrition',
  ],
  attendees: [
    'Nutritionists & Dietitians',
    'Healthcare Professionals',
    'Genetic Counselors',
    'Clinical Geneticists & Physicians',
    'UG & PG Students in Allied Sciences',
    'Research Scholars',
  ],
  registerUrl:
    'https://wa.me/918248408851?text=Hello%20ISFPW%2C%20I%20would%20like%20to%20register%20for%20The%20Genomic%20Plate%20Pre-Conference%20Workshop.',
  flyerImage: '/images/preconfernce.jpeg',
};

// Contact Page Content
export const contactContent = {
  hero: {
    eyebrow: 'GET IN TOUCH',
    title: 'Connect With ISFPW',
    lead: 'Connect with ISFPW about membership, education, research or collaboration.',
  },
  channels: {
    title: 'Direct Channels',
    lead: 'Reach our team directly via WhatsApp, email or phone for enquiries regarding membership, education, and institutional collaborations.',
    phone: contactChannels.phone,
    email: contactChannels.email,
    whatsappUrl: contactChannels.whatsappUrl,
    emailUrl: contactChannels.emailUrl,
  },
  form: {
    title: 'Send an Enquiry',
    lead: 'Fill out the form below to connect with the ISFPW coordination team.',
    fields: [
      { name: 'name', label: 'Full Name', placeholder: 'Dr. / Ms. / Mr. Your Name' },
      { name: 'email', label: 'Email Address', placeholder: 'you@example.com' },
      { name: 'topic', label: 'Enquiry Topic', options: topics },
      { name: 'message', label: 'Message', placeholder: 'How can we help you?' },
    ],
  },
};

// Footer Content
export const footerContent = {
  tagline: ['Advancing Science.', 'Personalising Wellness.', 'Transforming Prevention.'],
  badge: 'Global Scientific Community',
  groups: [
    {
      title: 'About',
      links: [
        { label: 'Our Mission', href: '/about#mission' },
        { label: 'Our Team', href: '/about#leadership' },
        { label: 'Core Values', href: '/about' },
        { label: 'Partnerships', href: '/contact#partnerships' },
      ],
    },
    {
      title: 'Science',
      links: [
        { label: 'Functional Medicine', href: '/pillars#functional-medicine' },
        { label: 'Precision Nutrition', href: '/pillars#precision-nutrition' },
        { label: 'Genomics', href: '/pillars#genomics-precision-wellness' },
        { label: 'Research', href: '/education#publications' },
      ],
    },
    {
      title: 'Education',
      links: [
        { label: 'Programmes', href: '/education#programmes' },
        { label: 'Webinars', href: '/education#webinars' },
        { label: 'Workshops', href: '/education' },
        { label: 'Certificates', href: '/education' },
      ],
    },
    {
      title: 'Community',
      links: [
        { label: 'Membership', href: '/membership' },
        { label: 'Benefits', href: '/membership#benefits' },
        { label: 'Events', href: '/events' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ],
  copyright:
    '© 2026 International Society for Functional & Precision Wellness. All rights reserved.',
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use', href: '/terms' },
  ],
};
