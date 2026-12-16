'use client'

import Link from 'next/link'
import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { company, contactPage } from '@/lib/data'
import { submitEnquiry, type EnquiryPayload } from '@/lib/submit'
import { cn } from '@/lib/utils'

type FieldName = 'name' | 'mobile' | 'healthNote' | 'consent'

type FieldErrors = Partial<Record<FieldName, string>>

const initialValues: EnquiryPayload = {
  name: '',
  mobile: '',
  ageRange: '',
  goal: '',
  preferredBatch: '',
  experience: '',
  healthNote: '',
  consent: false,
  website: '',
}

const fieldOrder: FieldName[] = ['name', 'mobile', 'healthNote', 'consent']

function normaliseIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, '')
  const tenDigits = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits
  return /^[6-9]\d{9}$/.test(tenDigits) ? tenDigits : null
}

function validateField(name: FieldName, values: EnquiryPayload): string | undefined {
  switch (name) {
    case 'name': {
      if (values.name.trim().length < 2) {
        return 'Enter your full name (at least 2 characters).'
      }
      return undefined
    }
    case 'mobile': {
      const raw = values.mobile.trim()
      if (!raw) {
        return 'Enter your 10-digit Indian mobile number (starting with 6 to 9, with or without +91).'
      }
      if (!/^[0-9+\s()-]+$/.test(raw)) {
        return 'Use only digits, spaces or +91 for your mobile number.'
      }
      if (!normaliseIndianMobile(raw)) {
        return 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9 (for example +91 98765 43210).'
      }
      return undefined
    }
    case 'healthNote': {
      if (values.healthNote.trim().length > 500) {
        return 'Shorten your health note to 500 characters or fewer.'
      }
      return undefined
    }
    case 'consent': {
      if (!values.consent) {
        return 'Tick the box to agree that a coach can contact you about your free trial pass.'
      }
      return undefined
    }
  }
}

function validateAll(values: EnquiryPayload): FieldErrors {
  const errors: FieldErrors = {}
  for (const field of fieldOrder) {
    const err = validateField(field, values)
    if (err) errors[field] = err
  }
  return errors
}

const inputBase =
  'min-h-12 w-full rounded-input border bg-surface-light px-4 py-3 font-body text-base text-text-on-light placeholder:text-muted-on-light transition-colors duration-200 ease-soft'

export function ContactForm() {
  const baseId = useId()
  const [values, setValues] = useState<EnquiryPayload>(initialValues)
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState<EnquiryPayload | null>(null)

  const successHeadingRef = useRef<HTMLHeadingElement>(null)
  const fieldRefs = useRef<
    Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>>
  >({})

  useEffect(() => {
    if (submitted) {
      successHeadingRef.current?.focus()
    }
  }, [submitted])

  const setField = <K extends keyof EnquiryPayload>(name: K, value: EnquiryPayload[K]) => {
    const next = { ...values, [name]: value }
    setValues(next)
    if ((fieldOrder as string[]).includes(name) && touched[name as FieldName]) {
      const err = validateField(name as FieldName, next)
      setErrors((prev) => {
        const copy = { ...prev }
        if (err) copy[name as FieldName] = err
        else delete copy[name as FieldName]
        return copy
      })
    }
  }

  const handleBlur = (name: FieldName) => {
    setTouched((prev) => ({ ...prev, [name]: true }))
    const err = validateField(name, values)
    setErrors((prev) => {
      const copy = { ...prev }
      if (err) copy[name] = err
      else delete copy[name]
      return copy
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return

    // Honeypot: pretend success and send nothing.
    if (values.website.trim().length > 0) {
      setSubmitting(true)
      await submitEnquiry(values)
      setSubmitting(false)
      setSubmitted(values)
      return
    }

    const nextErrors = validateAll(values)
    const allTouched: Partial<Record<FieldName, boolean>> = {}
    for (const f of fieldOrder) allTouched[f] = true
    setTouched(allTouched)
    setErrors(nextErrors)
    setSubmitAttempted(true)

    const firstInvalid = fieldOrder.find((f) => Boolean(nextErrors[f]))
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus()
      return
    }

    setSubmitting(true)
    await submitEnquiry(values)
    setSubmitting(false)
    setSubmitted(values)
  }

  const resetForm = () => {
    setValues(initialValues)
    setTouched({})
    setErrors({})
    setSubmitAttempted(false)
    setSubmitted(null)
  }

  if (submitted) {
    const firstName = submitted.name.trim().split(/\s+/)[0] || 'there'
    const summaryRows = [
      { label: 'Name', value: submitted.name.trim() },
      { label: 'Mobile', value: submitted.mobile.trim() },
      ...(submitted.ageRange ? [{ label: 'Age range', value: submitted.ageRange }] : []),
      ...(submitted.goal ? [{ label: 'Goal', value: submitted.goal }] : []),
      ...(submitted.preferredBatch ? [{ label: 'Preferred batch', value: submitted.preferredBatch }] : []),
      ...(submitted.experience ? [{ label: 'Experience', value: submitted.experience }] : []),
      ...(submitted.healthNote.trim() ? [{ label: 'Health note', value: submitted.healthNote.trim() }] : []),
    ]

    return (
      <div
        aria-live="polite"
        className="work-fade flex flex-col gap-8 rounded-photo border border-line-light bg-surface-light p-6 md:p-10"
      >
        <div className="flex flex-col gap-4">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent text-bg-dark">
            <Check aria-hidden="true" className="size-5" />
          </span>
          <h2
            ref={successHeadingRef}
            tabIndex={-1}
            className="type-h2 text-balance outline-none"
          >
            Thanks, {firstName}. A coach will message you within one working day.
          </h2>
          <p className="type-body text-pretty text-muted-on-light">
            We will confirm your free one-day trial slot on {submitted.mobile.trim()} for SCO 118, Sector 20,
            Panchkula.
          </p>
        </div>

        <dl className="border-t border-line-light">
          {summaryRows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-1 border-b border-line-light py-4 sm:grid-cols-[160px_1fr] sm:gap-4"
            >
              <dt className="font-body text-sm text-muted-on-light">{row.label}</dt>
              <dd className="font-body text-base font-medium text-pretty">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-4">
          <Button type="button" onClick={resetForm}>
            {contactPage.resetLabel}
          </Button>
          <Button href={company.whatsappHref} target="_blank" rel="noopener noreferrer" variant="secondary" className="px-4 text-accent-on-light">
            Message us on WhatsApp
          </Button>
          <Button href="/glow-ups" variant="secondary" className="px-4 text-accent-on-light">
            {contactPage.workLinkLabel}
          </Button>
        </div>
      </div>
    )
  }

  const errorList = fieldOrder
    .map((f) => ({ field: f, message: errors[f] }))
    .filter((item): item is { field: FieldName; message: string } => Boolean(item.message))

  const noteCount = values.healthNote.trim().length

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      {submitAttempted && errorList.length > 0 ? (
        <div
          role="alert"
          className="rounded-input border border-error bg-surface-light p-5 text-text-on-light"
        >
          <p className="font-body text-base font-bold text-error">
            Please fix {errorList.length === 1 ? 'this field' : `these ${errorList.length} fields`} before sending:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 font-body text-sm text-text-on-light">
            {errorList.map((item) => (
              <li key={item.field}>{item.message}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Hidden honeypot trap for automated spam */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${baseId}-website`}>Website</label>
        <input
          id={`${baseId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setField('website', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-name`} className="font-body text-base font-bold">
            Name
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.name = el
            }}
            id={`${baseId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
            value={values.name}
            onChange={(e) => setField('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            className={cn(inputBase, errors.name ? 'border-error' : 'border-line-light')}
          />
          {errors.name ? (
            <p id={`${baseId}-name-err`} className="font-body text-sm text-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-mobile`} className="font-body text-base font-bold">
            Mobile number (+91)
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.mobile = el
            }}
            id={`${baseId}-mobile`}
            name="mobile"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? `${baseId}-mobile-err` : undefined}
            value={values.mobile}
            onChange={(e) => setField('mobile', e.target.value)}
            onBlur={() => handleBlur('mobile')}
            className={cn(inputBase, errors.mobile ? 'border-error' : 'border-line-light')}
          />
          {errors.mobile ? (
            <p id={`${baseId}-mobile-err`} className="font-body text-sm text-error">
              {errors.mobile}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-ageRange`} className="font-body text-base font-bold">
            Age range
          </label>
          <div className="relative">
            <select
              id={`${baseId}-ageRange`}
              name="ageRange"
              value={values.ageRange}
              onChange={(e) => setField('ageRange', e.target.value)}
              className={cn(inputBase, 'appearance-none border-line-light pr-10')}
            >
              <option value="">Select age range</option>
              {contactPage.ageRangeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-on-light"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-goal`} className="font-body text-base font-bold">
            Goal
          </label>
          <div className="relative">
            <select
              id={`${baseId}-goal`}
              name="goal"
              value={values.goal}
              onChange={(e) => setField('goal', e.target.value)}
              className={cn(inputBase, 'appearance-none border-line-light pr-10')}
            >
              <option value="">Select goal</option>
              {contactPage.goalOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-on-light"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-preferredBatch`} className="font-body text-base font-bold">
            Preferred batch
          </label>
          <div className="relative">
            <select
              id={`${baseId}-preferredBatch`}
              name="preferredBatch"
              value={values.preferredBatch}
              onChange={(e) => setField('preferredBatch', e.target.value)}
              className={cn(inputBase, 'appearance-none border-line-light pr-10')}
            >
              <option value="">Select batch</option>
              {contactPage.batchOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-on-light"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={`${baseId}-experience`} className="font-body text-base font-bold">
            Experience
          </label>
          <div className="relative">
            <select
              id={`${baseId}-experience`}
              name="experience"
              value={values.experience}
              onChange={(e) => setField('experience', e.target.value)}
              className={cn(inputBase, 'appearance-none border-line-light pr-10')}
            >
              <option value="">Select experience</option>
              {contactPage.experienceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-on-light"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <label htmlFor={`${baseId}-healthNote`} className="font-body text-base font-bold">
            Health note <span className="font-normal text-muted-on-light">(optional)</span>
          </label>
          <span
            aria-live="polite"
            className={cn(
              'font-body text-sm tabular-nums',
              noteCount > 500 ? 'text-error' : 'text-muted-on-light',
            )}
          >
            {noteCount} / 500 characters
          </span>
        </div>
        <textarea
          ref={(el) => {
            fieldRefs.current.healthNote = el
          }}
          id={`${baseId}-healthNote`}
          name="healthNote"
          rows={4}
          placeholder="Anything we should know, such as an injury?"
          aria-invalid={Boolean(errors.healthNote)}
          aria-describedby={errors.healthNote ? `${baseId}-healthNote-err` : undefined}
          value={values.healthNote}
          onChange={(e) => setField('healthNote', e.target.value)}
          onBlur={() => handleBlur('healthNote')}
          className={cn(inputBase, 'min-h-28 resize-y', errors.healthNote ? 'border-error' : 'border-line-light')}
        />
        {errors.healthNote ? (
          <p id={`${baseId}-healthNote-err`} className="font-body text-sm text-error">
            {errors.healthNote}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex min-h-12 items-center gap-3">
          <input
            ref={(el) => {
              fieldRefs.current.consent = el
            }}
            id={`${baseId}-consent`}
            name="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${baseId}-consent-err` : undefined}
            checked={values.consent}
            onChange={(e) => setField('consent', e.target.checked)}
            onBlur={() => handleBlur('consent')}
            className="size-5 shrink-0 accent-accent"
          />
          <label htmlFor={`${baseId}-consent`} className="font-body text-base leading-snug">
            {contactPage.consentLabel}.{' '}
            <Link
              href="/privacy"
              className="font-semibold text-accent-on-light underline underline-offset-[4px]"
            >
              {contactPage.consentPrivacyLinkText}
            </Link>
            .
          </label>
        </div>
        {errors.consent ? (
          <p id={`${baseId}-consent-err`} className="font-body text-sm text-error">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="pt-2">
        <Button type="submit" disabled={submitting} aria-busy={submitting}>
          {submitting ? contactPage.submittingLabel : contactPage.submitLabel}
        </Button>
      </div>
    </form>
  )
}
