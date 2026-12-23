interface SectionHeadingProps {
  title: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white text-balance">{title}</h2>
      {description && <p className="mt-3 text-abyss-100/70 text-base leading-relaxed">{description}</p>}
    </div>
  )
}
