import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={cn('size-8 shrink-0', className)}
    >
      <rect x="2" y="2" width="176" height="176" rx="28" fill="#121315" stroke="#33363B" strokeWidth="4" />
      <path d="M44 44V136" stroke="#F4F4F2" strokeWidth="14" strokeLinecap="square" />
      <path d="M44 44H74C98 44 108 60 108 90C108 120 98 136 74 136H44" stroke="#F4F4F2" strokeWidth="14" strokeLinejoin="round" />
      <path d="M132 44V136" stroke="#F2511F" strokeWidth="14" strokeLinecap="square" />
      <path d="M118 58L132 44" stroke="#F2511F" strokeWidth="14" strokeLinecap="square" />
    </svg>
  )
}
