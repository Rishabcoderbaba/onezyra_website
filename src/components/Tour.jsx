import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Volume2, VolumeX, Play, ArrowUpRight, Globe, LayoutGrid, Send, Star } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import Button from './ui/Button'
import { PAYLOADS } from '../config/site'
import { telegramLink } from '../lib/telegram'

const POINTS = [
  { icon: Globe, text: 'Open onezyra.in, no sign-up needed' },
  { icon: LayoutGrid, text: 'Pick the category you need' },
  { icon: Send, text: 'Open our official Telegram bot' },
  { icon: Star, text: 'Pay with Telegram Stars and get access right in the bot' },
]

export default function Tour() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)

  // Autoplay (muted) only while the video is on screen.
  useEffect(() => {
    const v = ref.current
    if (!v || reduce) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.4 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduce])

  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    if (v.paused) v.play().catch(() => {})
  }
  const play = () => ref.current?.play().catch(() => {})

  return (
    <section id="tour" aria-labelledby="tour-title" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-96 max-w-3xl rounded-full bg-violet-700/10 blur-[120px]" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            id="tour-title"
            align="left"
            eyebrow="Watch the tour"
            title="See ONEZYRA in action"
            description="One minute, from the website to your access in Telegram."
          />
          <ul className="mt-10 space-y-4">
            {POINTS.map(({ icon: Icon, text }, i) => (
              <Reveal as="li" key={text} delay={0.1 + i * 0.07} className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-white/[0.03]">
                  <Icon className="h-[18px] w-[18px] text-violet-200" strokeWidth={1.75} />
                </span>
                <span className="text-[15px] text-soft sm:text-base">{text}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4}>
            <div className="mt-10">
              <Button href={telegramLink(PAYLOADS.getStarted)} external variant="violet" size="lg">
                Try it on Telegram <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="mx-auto w-full max-w-[20rem] sm:max-w-[22rem]">
          <div className="relative rounded-[2.6rem] border border-line-strong bg-[#0c0c0e] p-2.5 shadow-[0_50px_140px_-40px_rgba(124,58,237,0.65)]">
            <div aria-hidden="true" className="absolute left-1/2 top-4 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
            <div className="relative overflow-hidden rounded-[2.1rem] bg-black" style={{ aspectRatio: '9 / 16' }}>
              <video
                ref={ref}
                className="h-full w-full object-cover"
                src="media/onezyra-tour.mp4"
                poster="media/onezyra-tour-poster.jpg"
                muted
                loop
                playsInline
                preload="metadata"
                controls={reduce || undefined}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                aria-label="ONEZYRA website and Telegram bot tour video"
              />
              {!playing && !reduce && (
                <button
                  type="button"
                  onClick={play}
                  aria-label="Play the tour video"
                  className="absolute inset-0 flex items-center justify-center bg-black/20"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-ink shadow-xl">
                    <Play className="ml-1 h-6 w-6" fill="currentColor" />
                  </span>
                </button>
              )}
              {!reduce && (
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                  className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3.5 py-2 text-xs font-medium text-white backdrop-blur"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  {muted ? 'Tap for sound' : 'Sound on'}
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
