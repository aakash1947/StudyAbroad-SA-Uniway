import {
  BadgeCheck,
  BriefcaseBusiness,
  FileCheck2,
  Globe2,
  GraduationCap,
  Handshake,
  Landmark,
  Map,
  MessagesSquare,
  NotebookPen,
  Plane,
  ShieldCheck,
  Sparkles,
  Users,
  WalletCards,
} from 'lucide-react';

export const contactPlaceholders = {
  phone: '[ADD PHONE NUMBER HERE]',
  email: '[ADD EMAIL HERE]',
  address: '[ADD OFFICE ADDRESS HERE]',
  whatsapp: '[ADD WHATSAPP NUMBER HERE]',
};

export const homeServices = [
  {
    icon: GraduationCap,
    title: 'University Selection',
    description:
      'Compare institutions, entry requirements, tuition ranges, and long-term outcomes before you apply.',
  },
  {
    icon: NotebookPen,
    title: 'Course Guidance',
    description:
      'Match academic strengths, career goals, and destination preferences with the right program options.',
  },
  {
    icon: FileCheck2,
    title: 'Visa Documentation',
    description:
      'Prepare documentation with clarity and care so your submission process stays organized and transparent.',
  },
  {
    icon: Plane,
    title: 'Pre-Departure Support',
    description:
      'Plan travel, accommodation, essential checklists, and first-arrival readiness with structured guidance.',
  },
];

export const whyChooseUs = [
  'Personalized student counselling',
  'Country and university shortlisting',
  'Transparent documentation support',
  'End-to-end admission guidance',
  'Student-first approach',
  'Global education focus',
];

export const counters = [
  { value: '06+', label: 'Multiple Study Destinations' },
  { value: '360°', label: 'End-to-End Guidance' },
  { value: '1:1', label: 'Personalized Counselling' },
  { value: 'Full', label: 'Application Support' },
];

export const destinations = [
  {
    title: 'Study in UK',
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    courses: 'Business, Engineering, Data Science, Finance, Public Health',
    why: 'Students choose the UK for globally respected degrees, focused course durations, and vibrant city life.',
    points: ['Strong academic reputation', 'Wide postgraduate options', 'Career-oriented learning environment'],
  },
  {
    title: 'Study in Canada',
    image:
      'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1200&q=80',
    courses: 'Computer Science, Project Management, Nursing, Hospitality, AI',
    why: 'Canada appeals to students seeking quality education, multicultural communities, and structured support systems.',
    points: ['Student-friendly cities', 'Practical learning pathways', 'Clear academic planning options'],
  },
  {
    title: 'Study in Australia',
    image:
      'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80',
    courses: 'MBA, Construction Management, IT, Nursing, Environmental Studies',
    why: 'Australia is valued for its research universities, lifestyle balance, and broad academic choices.',
    points: ['Industry-connected education', 'Modern campus culture', 'Strong destination diversity'],
  },
  {
    title: 'Study in USA',
    image:
      'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=1200&q=80',
    courses: 'STEM, Business Analytics, Media, Biomedical Sciences, Design',
    why: 'The USA offers extensive university variety, interdisciplinary study paths, and a global academic network.',
    points: ['Broad course flexibility', 'Research-led universities', 'High-value specialization options'],
  },
  {
    title: 'Study in New Zealand',
    image:
      'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=80',
    courses: 'Agriculture, Tourism, IT, Education, Sustainability',
    why: 'Students appreciate New Zealand for its welcoming environment, balanced lifestyle, and quality institutions.',
    points: ['Supportive student environment', 'Focused academic communities', 'Lifestyle-driven destination appeal'],
  },
  {
    title: 'Study in Europe',
    image:
      'https://images.unsplash.com/photo-1471623432079-b009d30b6729?auto=format&fit=crop&w=1200&q=80',
    courses: 'Management, International Relations, Hospitality, Architecture, Technology',
    why: 'Europe offers cultural diversity, internationally aligned programs, and access to multiple academic ecosystems.',
    points: ['Multi-country exposure', 'Wide tuition range choices', 'Strong international learning experience'],
  },
];

export const coreValues = [
  { icon: ShieldCheck, title: 'Trust', description: 'Advice grounded in student goals, practical fit, and honest communication.' },
  { icon: Sparkles, title: 'Transparency', description: 'Clear process guidance with no inflated promises or misleading claims.' },
  { icon: BadgeCheck, title: 'Student Success', description: 'A service mindset shaped around readiness, clarity, and long-term outcomes.' },
  { icon: Globe2, title: 'Global Exposure', description: 'International education pathways planned with destination-specific context.' },
  { icon: Handshake, title: 'Professional Guidance', description: 'Support that balances care, structure, and informed decision-making.' },
];

export const teamPlaceholders = [
  'Counselling Team',
  'Admission Support Team',
  'Visa Documentation Team',
];

export const detailedServices = [
  {
    title: 'Career & Course Counselling',
    description:
      'We help students understand their academic background, career goals, budget, and preferred destination before suggesting suitable courses and universities.',
    icon: MessagesSquare,
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Country & University Selection',
    description:
      'We guide students in selecting the right destination, institution, and program based on eligibility, career outcomes, tuition fees, lifestyle, and future opportunities.',
    icon: Landmark,
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Application & Admission Support',
    description:
      'We assist with application forms, statement of purpose guidance, document preparation, and university communication.',
    icon: BriefcaseBusiness,
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Visa Documentation Guidance',
    description:
      'We help students prepare required visa documentation and understand the process clearly, while avoiding unrealistic guarantees.',
    icon: FileCheck2,
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Scholarship & Financial Guidance',
    description:
      'We guide students about available scholarship possibilities, tuition planning, and financial document preparation.',
    icon: WalletCards,
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Pre-Departure Guidance',
    description:
      'We prepare students for travel, accommodation, basic cultural understanding, packing checklist, and arrival support.',
    icon: Plane,
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
  },
];

export const studentCategories = [
  'Undergraduate students',
  'Postgraduate students',
  'Diploma students',
  'Professional course seekers',
  'Parents looking for guidance',
];

export const successStories = [
  'Student Success Story 01',
  'Student Success Story 02',
  'Student Success Story 03',
];

export const successStoryCopy =
  'A student received structured guidance for course selection, application documentation, and pre-departure planning.';

export const timelineSteps = [
  'Free Counselling',
  'Profile Evaluation',
  'University Shortlisting',
  'Application & Documentation',
  'Visa & Pre-Departure Guidance',
];

export const faqItems = [
  {
    question: 'Which country is best for study abroad?',
    answer:
      'The right destination depends on your academic background, budget, preferred career path, and lifestyle preferences.',
  },
  {
    question: 'Can SA Uniway help with university selection?',
    answer:
      'Yes. SA Uniway helps students compare universities, courses, eligibility, tuition, and long-term suitability.',
  },
  {
    question: 'Do you help with visa documentation?',
    answer:
      'Yes. Guidance includes preparing and organizing documents while helping students understand each stage clearly.',
  },
  {
    question: 'Do you provide scholarship guidance?',
    answer:
      'Yes. Students can receive support on scholarship possibilities, tuition planning, and related financial preparation.',
  },
  {
    question: 'How can I book counselling?',
    answer:
      'Use the contact page form or replace the placeholder contact details with your live channels to begin enquiries.',
  },
];

export const courseOptions = [
  'Business & Management',
  'Computer Science & IT',
  'Data Science & Analytics',
  'Engineering',
  'Finance & Accounting',
  'Health Sciences',
  'Hospitality & Tourism',
  'Media & Communication',
];

export const countryOptions = ['UK', 'Canada', 'Australia', 'USA', 'New Zealand', 'Europe'];

export const pageMeta = {
  home: {
    title: 'SA Uniway Study Abroad | Your Trusted Pathway to Global Education',
    description:
      'Professional overseas education guidance for country selection, university admissions, course shortlisting, and visa documentation support.',
  },
  about: {
    title: 'About SA Uniway | Trusted Study Abroad Consultancy',
    description:
      'Learn about SA Uniway, our mission, values, and commitment to helping students make informed global education decisions.',
  },
  services: {
    title: 'Services | Complete Study Abroad Support by SA Uniway',
    description:
      'Explore course counselling, university shortlisting, application assistance, visa documentation guidance, and pre-departure support.',
  },
  globalReach: {
    title: 'Global Reach | Study Destinations and Student Success',
    description:
      'Discover study destinations across the UK, Canada, Australia, USA, New Zealand, and Europe with SA Uniway guidance.',
  },
  contact: {
    title: 'Contact SA Uniway | Plan Your Study Abroad Journey',
    description:
      'Connect with SA Uniway for expert help on global education pathways, admissions, and visa documentation guidance.',
  },
};

export const aboutHighlights = [
  { icon: Users, label: 'Student-first counselling' },
  { icon: Globe2, label: 'International education focus' },
  { icon: Map, label: 'Destination-specific planning' },
];
