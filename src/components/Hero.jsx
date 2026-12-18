import { motion } from 'framer-motion';
import SmartImage from './SmartImage';

/**
 * Full-width hero with background image, navy overlay and animated content.
 * `size="lg"` is used on the home page; `size="md"` on inner pages.
 */
export default function Hero({ image, imageAlt, eyebrow, title, text, children, size = 'md' }) {
  const height = size === 'lg' ? 'min-h-[92vh] pt-32 pb-20' : 'min-h-[58vh] pt-36 pb-16 sm:min-h-[62vh]';
  return (
    <section className={`relative flex items-center overflow-hidden bg-navy-deep ${height}`}>
      <SmartImage src={image} alt={imageAlt} eager className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy-deep/80 to-navy-deep/55" />
      <div className="absolute inset-x-0 bottom-0 h-1 bg-brand-orange" aria-hidden="true" />

      <div className="container-x relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange sm:text-sm">
              <span className="h-px w-8 bg-brand-orange" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1
            className={`font-extrabold leading-[1.1] text-white ${
              size === 'lg' ? 'text-4xl sm:text-5xl lg:text-6xl xl:text-7xl' : 'text-3xl sm:text-4xl lg:text-5xl xl:text-6xl'
            }`}
          >
            {title}
          </h1>
          {text && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">{text}</p>
          )}
          {children}
        </motion.div>
      </div>
    </section>
  );
}
