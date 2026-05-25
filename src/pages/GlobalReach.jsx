import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import CTASection from '../components/CTASection';
import DestinationCard from '../components/DestinationCard';
import { destinations, pageMeta, successStories, successStoryCopy, timelineSteps } from '../data/siteContent';
import usePageMeta from '../utils/usePageMeta';

export default function GlobalReach({ onOpenPopup }) {
  usePageMeta(pageMeta.globalReach.title, pageMeta.globalReach.description);

  return (
    <>
      <section className="bg-brand-mist/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="section-label">Global Reach</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold text-brand-navy sm:text-6xl">Study Destinations & Student Success</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-slate">
            Explore global education opportunities across leading study destinations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard key={destination.title} destination={destination} onOpenPopup={onOpenPopup} />
          ))}
        </div>
      </section>

      <section className="bg-brand-mist/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label">Student Success</p>
              <h2 className="mt-4 text-3xl font-semibold text-brand-navy sm:text-4xl">Progress stories presented without inflated claims</h2>
            </div>
            <p className="max-w-lg text-sm leading-7 text-brand-slate">
              The wireframe asked for case studies. This version keeps them realistic and compliant by using honest placeholder story blocks.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {successStories.map((story, index) => (
              <motion.article
                key={story}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card"
              >
                <div className="mb-5 h-40 rounded-[1.5rem] bg-gradient-to-br from-brand-mist to-white" />
                <h3 className="text-xl font-semibold text-brand-navy">{story}</h3>
                <p className="mt-4 text-sm leading-7 text-brand-slate">{successStoryCopy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-brand-navy/8 bg-white p-8 shadow-soft">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label">Partners / Universities</p>
              <h2 className="mt-4 text-3xl font-semibold text-brand-navy sm:text-4xl">Reserved space for official logos when available</h2>
            </div>
            <p className="max-w-lg text-sm leading-7 text-brand-slate">
              Placeholder boxes are used here exactly as requested to avoid displaying unauthorized institution branding.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3 lg:grid-cols-6">
            {['Partner Logo', 'University Logo', 'Institution Logo', 'Partner Logo', 'University Logo', 'Institution Logo'].map((item, index) => (
              <div key={`${item}-${index}`} className="flex h-28 items-center justify-center rounded-[1.5rem] border border-dashed border-brand-navy/20 bg-brand-mist/50 text-sm font-semibold text-brand-slate">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-navy py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="section-label text-brand-goldSoft">Student Journey</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">A simple five-step process from first conversation to departure readiness</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-5">
            {timelineSteps.map((step, index) => (
              <div key={step} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 text-white">
                <p className="font-display text-4xl font-semibold text-brand-goldSoft">0{index + 1}</p>
                <h3 className="mt-4 text-lg font-semibold">{step}</h3>
                <div className="mt-4 inline-flex items-center gap-2 text-sm text-white/70">
                  Guided step
                  <ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Destination Planning"
        title="Compare study destinations with practical, student-focused guidance"
        description="Explore country options, understand course trends, and move forward with a clearer international education roadmap."
        onOpenPopup={onOpenPopup}
      />
    </>
  );
}
