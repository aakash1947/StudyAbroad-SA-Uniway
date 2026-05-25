import { motion } from 'framer-motion';
import { Building2, CircleUserRound, Quote } from 'lucide-react';
import CTASection from '../components/CTASection';
import ServiceCard from '../components/ServiceCard';
import { aboutHighlights, coreValues, pageMeta, teamPlaceholders } from '../data/siteContent';
import usePageMeta from '../utils/usePageMeta';

const bannerImage =
  'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1400&q=80';

export default function About() {
  usePageMeta(pageMeta.about.title, pageMeta.about.description);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-navy py-24">
        <div className="absolute inset-0 opacity-20">
          <img src={bannerImage} alt="Counsellor and students in a university setting" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navyDark via-brand-navy/92 to-brand-navy/75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-label text-brand-goldSoft">Who We Are</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold text-white sm:text-6xl">About SA Uniway</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">
            Guiding students toward the right international education opportunities with clarity, trust, and care.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div>
          <p className="section-label">About The Brand</p>
          <h2 className="mt-4 text-3xl font-semibold text-brand-navy sm:text-4xl">An international education partner built around confidence and clarity</h2>
          <p className="mt-6 text-base leading-8 text-brand-slate">
            SA Uniway is a study abroad consultancy helping students plan their international education
            journey with proper counselling, course selection, university guidance, application support,
            and visa documentation assistance.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {aboutHighlights.map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-[1.5rem] border border-brand-navy/8 bg-brand-mist/60 p-5">
                <Icon className="h-5 w-5 text-brand-gold" />
                <p className="mt-4 text-sm font-semibold text-brand-navy">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-brand-navy/8 bg-white p-8 shadow-soft">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-brand-gold/12 p-4 text-brand-navy">
              <Quote />
            </div>
            <p className="section-label">Our Story</p>
          </div>
          <p className="mt-6 text-base leading-8 text-brand-slate">
            SA Uniway was created to make overseas education guidance easier, clearer, and more reliable
            for students and families navigating important academic decisions.
          </p>
          <div className="mt-8 space-y-6">
            <div className="rounded-[1.5rem] bg-brand-navy px-6 py-5 text-white">
              <h3 className="text-xl font-semibold">Mission</h3>
              <p className="mt-3 text-sm leading-7 text-white/78">
                Our mission is to simplify the study abroad process and help students make confident academic and career decisions.
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-brand-mist/70 px-6 py-5">
              <h3 className="text-xl font-semibold text-brand-navy">Vision</h3>
              <p className="mt-3 text-sm leading-7 text-brand-slate">
                To become a trusted overseas education partner for students who dream of building a successful global future.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-mist/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="section-label">Our Values</p>
            <h2 className="mt-4 text-3xl font-semibold text-brand-navy sm:text-4xl">Professional values that shape every student conversation</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {coreValues.map((value) => (
              <ServiceCard key={value.title} {...value} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-label">Our Team</p>
            <h2 className="mt-4 text-3xl font-semibold text-brand-navy sm:text-4xl">Dedicated support across counselling, admissions, and documentation</h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-brand-slate">
            Following the wireframe, this page uses team placeholders instead of invented staff identities.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {teamPlaceholders.map((team) => (
            <motion.article
              key={team}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card text-center"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-mist text-brand-navy">
                {team === 'Counselling Team' ? <CircleUserRound size={34} /> : <Building2 size={34} />}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-brand-navy">{team}</h3>
              <p className="mt-3 text-sm leading-7 text-brand-slate">
                Experienced operational support focused on careful planning, responsive communication, and student readiness.
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="Trusted Guidance"
        title="Build your international education plan with clarity"
        description="SA Uniway combines thoughtful counselling, structured support, and destination-focused advice for students and families."
      />
    </>
  );
}
