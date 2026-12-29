import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

/** People who ask their device for less motion get instant changes. */
export const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { gsap, useGSAP }
