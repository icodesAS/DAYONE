import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary'

type AnchorOnlyProps = Pick<ComponentProps<'a'>, 'target' | 'rel' | 'aria-label' | 'onClick'>

type ButtonProps = {
  variant?: Variant
  children: ReactNode
  className?: string
} & (
  | ({ href: string } & Omit<ComponentProps<typeof Link>, 'href' | 'className' | 'children'> & AnchorOnlyProps)
  | ({ href?: undefined } & Omit<ComponentProps<'button'>, 'className' | 'children'>)
)

const base =
  'group/btn inline-flex min-h-12 items-center font-body text-base font-bold leading-none transition-colors duration-200 ease-soft'

const variants: Record<Variant, string> = {
  primary: 'gap-4 rounded-full bg-signal py-1.5 pl-6 pr-1.5 text-ink hover:bg-signal-hover',
  secondary: 'rounded-full underline-offset-[6px] decoration-1 hover:underline',
}

function Inner({ variant, children }: { variant: Variant; children: ReactNode }) {
  if (variant === 'secondary') return <>{children}</>
  return (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-signal"
      >
        <ArrowRight className="size-4 transition-transform duration-300 ease-soft group-hover/btn:translate-x-1" />
      </span>
    </>
  )
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', children, className, ...rest } = props
  const classes = cn(base, variants[variant], className)

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...linkRest } = rest
    const isExternal = /^(tel:|mailto:|https?:)/.test(href)
    if (isExternal) {
      const { target, rel, 'aria-label': ariaLabel, onClick } = linkRest
      return (
        <a href={href} target={target} rel={rel} aria-label={ariaLabel} onClick={onClick} className={classes}>
          <Inner variant={variant}>{children}</Inner>
        </a>
      )
    }
    return (
      <Link href={href} className={classes} {...linkRest}>
        <Inner variant={variant}>{children}</Inner>
      </Link>
    )
  }

  const { type = 'button', ...buttonRest } = rest as ComponentProps<'button'>
  return (
    <button type={type} className={classes} {...buttonRest}>
      <Inner variant={variant}>{children}</Inner>
    </button>
  )
}
