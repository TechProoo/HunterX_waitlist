import { Building2, ChevronRight, KeyRound } from 'lucide-react'
import { useRef } from 'react'
import type { Role } from './api'
import { CONTENT } from './content'
import { calm, gsap, useGSAP } from './motion'

export function Start({ first, onPick }: { first: boolean; onPick: (role: Role) => void }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (calm) return
    gsap.from('.rise', { y: 22, opacity: 0, duration: 0.9, stagger: 0.09, delay: first ? 0.55 : 0, ease: 'power3.out' })
  }, { scope: root })

  return (
    <div className="screen" ref={root}>
      <h1 className="rise">Renting a house shouldn’t be this hard</h1>
      <p className="lede rise">Renters say what they need once. Agents get their own website and requests from people in their area.</p>
      <div className="roles rise">
        <button onClick={() => onPick('renter')}>
          <KeyRound aria-hidden="true" /> {CONTENT.renter.button} <ChevronRight aria-hidden="true" />
        </button>
        <button onClick={() => onPick('agent')}>
          <Building2 aria-hidden="true" /> {CONTENT.agent.button} <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <p className="note rise">Takes less than a minute. Free for renters.<br />We’ll message you on WhatsApp when HunterX opens in your area.</p>
    </div>
  )
}
