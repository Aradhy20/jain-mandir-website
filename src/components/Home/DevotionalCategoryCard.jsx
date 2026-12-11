import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

/**
 * DevotionalCategoryCard
 * Displays one of the four supporting devotional pathways:
 * 1. Bhajan Collection
 * 2. Pravachan
 * 3. Jambudweep Virtual Tour
 * 4. Jain Heritage
 */
export default function DevotionalCategoryCard({
  icon: Icon,
  title,
  titleHi,
  subtitle,
  badge,
  description,
  to,
  delay = 0,
}) {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="h-full"
    >
      <Link
        to={to}
        className="group relative h-full flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-surface border border-border/80 hover:border-secondary/60 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden block"
      >
        {/* Subtle decorative background gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-secondary/15 transition-colors pointer-events-none" />

        <div>
          {/* Header row: Icon & Badge */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
              <Icon size={22} className="stroke-[2.2]" />
            </div>

            {badge && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/5 text-primary border border-primary/15 group-hover:border-secondary/40 group-hover:text-secondary-dark transition-colors">
                {badge}
              </span>
            )}
          </div>

          {/* Titles */}
          <div className="space-y-1 mb-2.5">
            <h3 className="font-serif font-bold text-lg sm:text-xl text-text-main group-hover:text-primary transition-colors flex items-center gap-1.5">
              <span>{title}</span>
              <ArrowUpRight size={17} className="text-secondary opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 shrink-0" />
            </h3>
            {titleHi && (
              <p className="text-xs sm:text-sm font-medium text-secondary-dark tracking-wide">
                {titleHi}
              </p>
            )}
          </div>

          {/* Subtitle & Description */}
          {subtitle && (
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
              {subtitle}
            </p>
          )}

          <p className="text-xs sm:text-sm text-text-muted leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        {/* Footer Link Label */}
        <div className="pt-4 mt-5 border-t border-border/70 flex items-center text-xs font-bold text-primary group-hover:text-secondary transition-colors">
          <span>{t('Explore Now', 'अभी देखें')}</span>
          <span className="ml-1 text-sm leading-none transition-transform group-hover:translate-x-1">→</span>
        </div>
      </Link>
    </motion.div>
  );
}
