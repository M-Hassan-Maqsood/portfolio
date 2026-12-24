import Reveal from "@/components/Reveal"

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="mb-4 flex items-center gap-3">
        <span className="heading-line h-px w-8 bg-brand" />
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
      </div>
      <h2 className="text-balance font-sora text-3xl font-semibold tracking-tight text-ink md:text-[2.55rem] md:leading-tight">
        {title}
      </h2>
      {description ? <p className="mt-4 max-w-xl text-base leading-7 text-mute">{description}</p> : null}
    </Reveal>
  )
}
