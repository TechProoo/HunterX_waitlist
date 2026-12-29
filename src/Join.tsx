import { ArrowLeft, ArrowRight, CircleAlert, LoaderCircle } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { join, JoinError, type Role } from './api'
import { CONTENT } from './content'
import { calm, gsap, useGSAP } from './motion'
import { Options } from './Options'

export interface Joined {
  role: Role
  name: string
  area: string
  already: boolean
  token?: string
}

interface Props {
  role: Role
  onBack: () => void
  onJoined: (joined: Joined) => void
}

type Field = 'name' | 'whatsapp' | 'area' | 'choice' | 'consent'

export function Join({ role, onBack, onJoined }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const [values, setValues] = useState({ name: '', whatsapp: '', area: '', choice: '' })
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [failed, setFailed] = useState('')
  const [sending, setSending] = useState(false)
  const copy = CONTENT[role]

  useEffect(() => heading.current?.focus({ preventScroll: true }), [])

  useGSAP(() => {
    if (calm) return
    gsap.from('.rise', { y: 22, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' })
  }, { scope: root })

  const clear = (field: Field) => {
    setErrors((e) => ({ ...e, [field]: undefined }))
    setFailed('')
  }
  const set = (field: keyof typeof values, value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    clear(field)
  }

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending) return
    const form = e.currentTarget
    const digits = values.whatsapp.replace(/\D/g, '').length
    const found: Partial<Record<Field, string>> = {}
    if (!values.name.trim()) found.name = 'Please enter your name.'
    if (digits < 10 || digits > 15) found.whatsapp = 'Enter a full number, like 0801 234 5678.'
    if (!values.area.trim()) found.area = role === 'renter' ? 'Please enter a city or area.' : 'Please enter at least one area.'
    if (!values.choice) found.choice = 'Please pick one.'
    if (!consent) found.consent = 'Please tick this so we can message you.'
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      form.querySelector<HTMLInputElement>(`[name="${first === 'choice' ? copy.ask.id : first}"]`)?.focus()
      return
    }

    setSending(true)
    setFailed('')
    try {
      const name = values.name.trim()
      const area = values.area.trim()
      const result = await join({ role, name, area, whatsapp: values.whatsapp.trim(), [copy.ask.id]: values.choice, consent })
      const done = () => onJoined({ role, name, area, ...result })
      if (calm) done()
      else gsap.to(root.current, { y: -16, opacity: 0, duration: 0.35, ease: 'power2.in', onComplete: done })
    } catch (err) {
      setFailed(err instanceof JoinError ? err.message : 'Something went wrong. Please try again.')
      setSending(false)
    }
  }

  const input = (field: 'name' | 'whatsapp' | 'area') => ({
    name: field,
    value: values[field],
    onChange: (e: { target: { value: string } }) => set(field, e.target.value),
    'aria-invalid': !!errors[field],
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  })
  const error = (field: Field) => errors[field] && <em id={`${field}-error`}>{errors[field]}</em>

  return (
    <div className="screen" ref={root}>
      <button className="back" onClick={onBack} aria-label="Back"><ArrowLeft aria-hidden="true" /></button>
      <h1 className="rise" ref={heading} tabIndex={-1}>{copy.title}</h1>
      <p className="lede rise">{copy.text}</p>

      <form onSubmit={send} noValidate>
        <label className="field rise">
          <span>{copy.nameLabel}</span>
          <input autoComplete={role === 'renter' ? 'given-name' : 'name'} maxLength={80} {...input('name')} />
          {error('name')}
        </label>
        <label className="field rise">
          <span>WhatsApp number</span>
          <input type="tel" autoComplete="tel" maxLength={22} placeholder="0801 234 5678" {...input('whatsapp')} />
          {error('whatsapp')}
        </label>
        <label className="field rise">
          <span>{copy.areaLabel}</span>
          <input maxLength={120} placeholder={copy.areaHint} {...input('area')} />
          {error('area')}
        </label>
        <Options choice={copy.ask} value={values.choice} onChange={(v) => set('choice', v)} error={errors.choice} row />

        <div className="field rise">
          <div className="consent">
            <input id="consent" name="consent" type="checkbox" checked={consent} aria-describedby={errors.consent ? 'consent-error' : undefined} onChange={(e) => { setConsent(e.target.checked); clear('consent') }} />
            <label htmlFor="consent">I agree to be contacted by HunterX on WhatsApp.</label>
          </div>
          {error('consent')}
        </div>

        {failed && <p className="failed" role="alert"><CircleAlert aria-hidden="true" /> {failed}</p>}
        <div className="rise">
          <button className="btn" disabled={sending}>
            {sending ? <><LoaderCircle className="spin" aria-hidden="true" /> Joining…</> : <>Join the waitlist <ArrowRight aria-hidden="true" /></>}
          </button>
          <p className="note"><a href="/privacy.html" target="_blank">How we use your details</a></p>
        </div>
      </form>
    </div>
  )
}
