import { Quote, MessageSquareHeart, ArrowUpRight, Star, Info } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Button from './ui/Button'
import { REVIEWS, REVIEWS_ARE_SAMPLES, PAYLOADS } from '../config/site'
import { telegramLink } from '../lib/telegram'

/** Until real reviews exist, invite early members to share feedback. */
function FeedbackInvite() {
  return (
    <section id="reviews" aria-labelledby="feedback-title" className="relative py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 overflow-hidden rounded-3xl border border-line bg-surface p-8 text-center sm:p-10 md:flex-row md:text-left">
            <div aria-hidden="true" className="hairline-top absolute inset-x-12 top-0 h-px" />
            <div aria-hidden="true" className="absolute -left-20 top-1/2 h-60 w-60 -translate-y-1/2 rounded-full bg-violet-600/15 blur-3xl" />
            <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line-strong bg-white/[0.04]">
              <MessageSquareHeart className="h-6 w-6 text-violet-200" strokeWidth={1.75} />
            </span>
            <div className="relative flex-1">
              <h2 id="feedback-title" className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                Be one of our first members
              </h2>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted">
                ONEZYRA just launched. Tried it already? Tell us what you think. Your feedback shapes what we add next.
              </p>
            </div>
            <Button href={telegramLink(PAYLOADS.feedback)} external variant="ghost" size="lg" className="relative w-full md:w-auto">
              Share your feedback
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/** Shows real reviews from config/site.js; until then, the feedback invite. */
export default function Reviews() {
  if (!REVIEWS.length) return <FeedbackInvite />
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading id="reviews-title" eyebrow="Reviews" title="What our members say" />
        {REVIEWS_ARE_SAMPLES && (
          <p className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/[0.06] px-4 py-1.5 text-xs font-medium text-amber-100">
            <Info className="h-3.5 w-3.5" /> Sample reviews · demo content for a college project
          </p>
        )}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <Quote className="h-5 w-5 text-violet-300/70" />
                  {r.rating && (
                    <span className="flex gap-0.5" aria-label={`${r.rating} out of 5`}>
                      {Array.from({ length: 5 }, (_, k) => (
                        <Star key={k} className={`h-4 w-4 ${k < r.rating ? 'fill-violet-300 text-violet-300' : 'text-white/15'}`} />
                      ))}
                    </span>
                  )}
                </div>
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
