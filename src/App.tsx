import { useState } from 'react'
import type { Role } from './api'
import { BRAND, CONTENT } from './content'
import { Join, type Joined } from './Join'
import { calm, gsap, useGSAP } from './motion'
import { Start } from './Start'
import { Thanks } from './Thanks'

const ROLES: Role[] = ['renter', 'agent']

export default function App() {
  const [role, setRole] = useState<Role | null>(null)
  const [joined, setJoined] = useState<Joined | null>(null)
  const [first, setFirst] = useState(true)

  useGSAP(() => {
    if (calm) return
    gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .from('.planet', { yPercent: 14, opacity: 0, duration: 2.2 })
      .from('.planet img', { scale: 1.2, duration: 3.5 }, 0)
      .from('.logo', { y: 18, opacity: 0, duration: 0.9 }, 0.4)
  })

  const go = (next: Role | null) => {
    setFirst(false)
    setRole(next)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <div className="horizon" aria-hidden="true">
        <div className="planet">
          {ROLES.map((r) => <img key={r} src={CONTENT[r].photo} alt="" className={r === (role ?? 'renter') ? 'on' : ''} />)}
        </div>
      </div>
      <main>
        <img className="logo" src="/hunterx-logo-dark-bg.svg" alt={BRAND} width="1020" height="232" />
        {joined ? <Thanks joined={joined} />
          : role ? <Join role={role} onBack={() => go(null)} onJoined={setJoined} />
          : <Start first={first} onPick={go} />}
      </main>
    </>
  )
}
