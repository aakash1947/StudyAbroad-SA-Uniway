import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function DestinationCard({ destination, onOpenPopup }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-[1.75rem] border border-brand-navy/8 bg-white shadow-soft"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.title}
          className="h-full w-full object-cover transition duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/20 to-transparent" />
        <div className="absolute bottom-5 left-5">
          <p className="section-label text-brand-goldSoft">Global Guidance</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{destination.title}</h3>
        </div>
      </div>
      <div className="space-y-5 p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">Popular Courses</p>
          <p className="mt-2 text-sm leading-7 text-brand-slate">{destination.courses}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">Why Students Choose It</p>
          <p className="mt-2 text-sm leading-7 text-brand-slate">{destination.why}</p>
        </div>
        <ul className="space-y-2">
          {destination.points.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm leading-6 text-brand-slate">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-navy" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy"
          onClick={() => onOpenPopup(destination.title.replace('Study in ', ''))}
        >
          Know More
          <ArrowUpRight size={16} />
        </button>
      </div>
    </motion.article>
  );
}
