import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle, MessageCircle } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { addAnswers, JoinError } from './api'
import { CONTENT } from './content'
import type { Joined } from './Join'
import { calm, gsap, useGSAP } from './motion'
import { Options } from './Options'

export function Thanks({ joined }: { joined: Joined }) {
  const { role, name, area, already, token } = joined
  const copy = CONTENT[role]
  const root = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const [money, setMoney] = useState('')
  const [story, setStory] = useState('')
  const [status, setStatus] = useState<'asking' | 'sending' | 'done'>(token ? 'asking' : 'done')
  const [failed, setFailed] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [status === 'done']) // eslint-disable-line react-hooks/exhaustive-deps

  useGSAP(() => {
    if (calm) return
    gsap.from('.rise', { y: 22, opacity: 0, duration: 0.9, stagger: 0.08, delay: 0.15, ease: 'power3.out' })
  }, { scope: root, dependencies: [status === 'done'], revertOnUpdate: true })

  const send = async (e: FormEvent) => {
    e.preventDefault()
    if (!token || status === 'sending') return
    if (!money && !story.trim()) return setStatus('done')
    setStatus('sending')
    setFailed('')
    try {
      await addAnswers(token, { [copy.budget.id]: money, [copy.story.id]: story.trim() })
      setStatus('done')
    } catch (err) {
      setFailed(err instanceof JoinError ? err.message : 'Something went wrong. Please try again.')
      setStatus('asking')
    }
  }

  const link = `${window.location.origin}/?from=friend`
  const share = `https://wa.me/?text=${encodeURIComponent(`${copy.share} ${link}`)}`
  const opens = `We’ll message you on WhatsApp when HunterX opens in ${role === 'agent' ? 'your area' : area}.`

  if (status === 'done') {
    return (
      <div className="screen" ref={root}>
        <CircleCheck className="mark rise" aria-hidden="true" />
        <h1 className="rise" ref={heading} tabIndex={-1}>{already ? 'You’re already on the list' : token && (money || story.trim()) ? `Thank you, ${name}` : `You’re on the list, ${name}`}</h1>
        <p className="lede rise">{opens} Know someone who {role === 'agent' ? 'is an agent' : 'is house hunting'}? Send it to them.</p>
        <a className="btn share rise" href={share} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> Share on WhatsApp</a>
      </div>
    )
  }

  const empty = !money && !story.trim()
  return (
    <div className="screen" ref={root}>
      <h1 className="rise" ref={heading} tabIndex={-1}>You’re on the list, {name}</h1>
      <p className="lede rise">{opens} Two quick questions would help us build it right.</p>
      <form onSubmit={send}>
        <Options choice={copy.budget} value={money} onChange={setMoney} />
        <label className="field rise">
          <span>{copy.story.text}</span>
          <textarea rows={3} maxLength={1500} value={story} onChange={(e) => setStory(e.target.value)} />
        </label>
        {failed && <p className="failed" role="alert"><CircleAlert aria-hidden="true" /> {failed}</p>}
        <button className={empty ? 'btn quiet rise' : 'btn rise'} disabled={status === 'sending'}>
          {status === 'sending' ? <><LoaderCircle className="spin" aria-hidden="true" /> Sending…</> : <>{empty ? 'Skip' : 'Send'} <ArrowRight aria-hidden="true" /></>}
        </button>
      </form>
    </div>
  )
}
