import { Quote } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { REVIEWS } from '../config/site'

/** Shows only when REVIEWS in config/site.js has real customer feedback. */
export default function Reviews() {
  if (!REVIEWS.length) return null
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="reviews-title" eyebrow="Reviews" title="What our members say" />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <Quote className="h-5 w-5 text-violet-300/70" />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-soft">{r.text}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500/15 text-sm font-semibold text-violet-200">
                    {r.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-white">{r.name}</span>
                    {r.note && <span className="block text-xs text-muted">{r.note}</span>}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
