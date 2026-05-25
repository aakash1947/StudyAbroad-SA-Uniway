import { motion } from 'framer-motion';
import {
  Award,
  CalendarDays,
  Globe2,
  GraduationCap,
  RefreshCw,
  UsersRound,
} from 'lucide-react';
import whoWeAreVisual from '../assets/who-we-are-visual.webp';

const badges = [
  { icon: GraduationCap, label: 'Study Abroad Experts' },
  { icon: Globe2, label: 'Global Education Guidance' },
  { icon: UsersRound, label: '1:1 Counselling' },
];

const cards = [
  {
    icon: Award,
    title: '6+ Years Experience',
    text: 'Student counselling and training expertise.',
  },
  {
    icon: RefreshCw,
    title: '360° Guidance',
    text: 'From university selection to visa support.',
  },
  {
    icon: Globe2,
    title: 'Global Destinations',
    text: 'UK, Canada, Australia, USA, Europe, New Zealand.',
  },
  {
    icon: UsersRound,
    title: 'Student-First Approach',
    text: 'Personalized guidance for every profile.',
  },
];

function Badge({ icon: Icon, label, className = '' }) {
  return (
    <div
      className={`rounded-[1.35rem] border border-white/80 bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(18,61,115,0.12)] backdrop-blur ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[1rem] bg-brand-mist text-[#1E63FF]">
          <Icon className="h-5 w-5" />
        </span>
        <span className="text-sm font-semibold leading-5 text-brand-navy">{label}</span>
      </div>
    </div>
  );
}

function TrustCard({ icon: Icon, title, text }) {
  return (
    <div className="flex min-h-[130px] w-full items-center gap-[18px] rounded-[22px] border border-[#EAF2FF] bg-white p-6 shadow-[0_16px_36px_rgba(76,105,160,0.10)] xl:max-w-[300px]">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0B63E5] text-white">
        <Icon className="h-8 w-8" />
      </div>
      <div className="min-w-0">
        <h3 className="text-[22px] font-extrabold leading-[1.1] text-[#0B63E5]">{title}</h3>
        <p className="mt-2 text-[14px] leading-[1.5] text-brand-slate">{text}</p>
      </div>
    </div>
  );
}

export default function WhoWeAreSection({ onOpenPopup }) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(30,99,255,0.08),transparent_24%),radial-gradient(circle_at_top_right,rgba(173,216,255,0.18),transparent_22%),linear-gradient(180deg,#ffffff_0%,#f6fbff_54%,#ffffff_100%)] py-10 sm:py-12 lg:flex lg:min-h-[100svh] lg:items-center lg:py-5">
      <div className="absolute left-0 top-20 h-44 w-44 rounded-full bg-sky-200/20 blur-3xl" />
      <div className="absolute right-0 top-8 h-56 w-56 rounded-full bg-brand-gold/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute left-[18%] top-[18%] h-28 w-28 rounded-full bg-sky-200/30 blur-3xl" />
            <div className="absolute bottom-[16%] right-[10%] h-28 w-28 rounded-full bg-brand-gold/15 blur-3xl" />

            <div className="relative mx-auto w-full max-w-[700px]">
              <div className="relative flex items-center justify-center rounded-[2rem]">
                <img
                  src={whoWeAreVisual}
                  alt="Student with travel suitcase and global landmarks representing study abroad opportunities"
                  className="relative z-[1] h-[280px] w-auto max-w-full object-contain sm:h-[360px] md:h-[420px] lg:h-[45vh] lg:max-h-[440px] xl:h-[48vh] xl:max-h-[500px]"
                />

                <div className="pointer-events-none absolute inset-x-[6%] top-[8%] z-0 h-[82%] rounded-full border border-[#1E63FF]/12" />
                <div className="pointer-events-none absolute left-[10%] top-[14%] z-0 h-[58%] w-[76%] rounded-full bg-[radial-gradient(circle,rgba(30,99,255,0.08),transparent_62%)] blur-2xl" />
              </div>

              <div className="absolute left-0 top-[18%] hidden w-[195px] lg:block">
                <Badge icon={GraduationCap} label="Study Abroad Experts" />
              </div>
              <div className="absolute left-0 top-[44%] hidden w-[220px] lg:block">
                <Badge icon={Globe2} label="Global Education Guidance" />
              </div>
              <div className="absolute left-4 top-[70%] hidden w-[185px] lg:block">
                <Badge icon={UsersRound} label="1:1 Counselling" />
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:hidden">
              {badges.map((badge) => (
                <Badge key={badge.label} icon={badge.icon} label={badge.label} className="h-full" />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.05 }}
            className="mx-auto w-full max-w-[620px] lg:max-w-none"
          >
            <div className="flex items-center gap-3">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#1E63FF] sm:text-base">
                Who We Are
              </p>
              <span className="h-[2px] w-10 rounded-full bg-[#1E63FF] sm:w-14" />
            </div>

            <h2 className="mt-4 font-display text-[2.45rem] font-semibold leading-[0.98] text-brand-navy sm:text-[3rem] lg:text-[3.9rem] xl:text-[4.3rem]">
              Your Trusted Study Abroad Partner for a{' '}
              <span className="text-[#1E63FF]">Global Future</span>
            </h2>

            <div className="mt-5 h-[5px] w-16 rounded-full bg-[#1E63FF] sm:w-20" />

            <div className="mt-6 max-w-[35rem] space-y-5 text-base leading-8 text-brand-slate sm:text-[1.02rem] lg:text-[1.05rem] xl:text-lg">
              <p>
                SA Uniway Study Abroad guides students to the right country, university, course, and visa
                pathway with clear, practical, and career-focused counselling.
              </p>
              <p>
                With 6+ years of experience, we support students from counselling to admission, visa, and
                pre-departure—making the study abroad journey easier and more confident.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#1E63FF] to-brand-navy px-6 py-3.5 text-base font-semibold text-white shadow-[0_18px_45px_rgba(30,99,255,0.24)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_rgba(18,61,115,0.22)] sm:px-7 sm:text-lg"
                onClick={() => onOpenPopup()}
              >
                <CalendarDays className="h-5 w-5 sm:h-6 sm:w-6" />
                Book Free Counselling
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-8 grid gap-4 sm:grid-cols-2 xl:mt-6 xl:grid-cols-4 xl:gap-5"
        >
          {cards.map((card) => (
            <TrustCard key={card.title} icon={card.icon} title={card.title} text={card.text} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
