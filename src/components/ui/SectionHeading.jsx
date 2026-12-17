import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, align = 'center', id }) {
  const alignCls = align === 'center' ? 'mx-auto text-center items-center' : 'items-start'
  return (
    <div className={`flex max-w-2xl flex-col ${alignCls}`}>
      {eyebrow && (
        <Reveal>
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-violet-300/90">
            <span className="h-px w-5 bg-violet-400/60" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 id={id} className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-[2.6rem] sm:leading-[1.1]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
