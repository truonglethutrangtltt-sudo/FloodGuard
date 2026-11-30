import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  tone?: 'light' | 'dark'
}

/* Tiêu đề dùng chung cho mỗi section */
export function SectionHeading({ eyebrow, title, description, tone = 'light' }: SectionHeadingProps) {
  const isDark = tone === 'dark'
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p
        className={cn(
          'font-mono text-xs font-medium uppercase tracking-[0.2em]',
          isDark ? 'text-tech' : 'text-primary',
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          'mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl',
          isDark ? 'text-white' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-4 text-pretty leading-relaxed',
            isDark ? 'text-slate-300' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
