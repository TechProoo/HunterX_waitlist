import type { Role } from './api'

export const BRAND = 'HunterX'

export type Choice = { id: string; text: string; options: string[] }

/** All the wording that depends on who is joining. */
export const CONTENT: Record<Role, {
  button: string
  title: string
  text: string
  nameLabel: string
  areaLabel: string
  areaHint: string
  photo: string
  /** Asked on the form. */
  ask: Choice
  /** Asked after joining. Both are optional. */
  budget: Choice
  story: { id: string; text: string }
  share: string
}> = {
  renter: {
    button: 'I need a place',
    title: 'Say what you need once',
    text: 'Agents with a matching place come to you.',
    nameLabel: 'First name',
    areaLabel: 'City or area',
    areaHint: 'e.g. Bodija, Ibadan',
    photo: '/photos/city.webp',
    ask: { id: 'needed_when', text: 'When do you need a place?', options: ['Now', '1 to 3 months', 'Later'] },
    budget: { id: 'budget', text: 'What’s your total budget for rent and fees?', options: ['Under ₦200,000', '₦200,000 to ₦500,000', '₦500,000 to ₦1 million', 'Above ₦1 million'] },
    story: { id: 'wasted_most', text: 'What wasted most of your time or money last time?' },
    share: 'Looking for a place to rent? On HunterX you say what you need once, and agents with a matching place come to you. Join the waitlist:',
  },
  agent: {
    button: 'I’m an agent or realtor, I want my website',
    title: 'Get your own website',
    text: 'Plus requests from people looking to rent in your area.',
    nameLabel: 'Name',
    areaLabel: 'Areas you cover',
    areaHint: 'e.g. Agbowo, Bodija, Orogun',
    photo: '/photos/apartments.webp',
    ask: { id: 'has_website', text: 'Do you have a website now?', options: ['Yes', 'No', 'Had one before'] },
    budget: { id: 'intro_price', text: 'What would you pay for a client who has already settled on budget, area and move-in date?', options: ['Nothing', 'Up to ₦5,000', '₦5,000 to ₦20,000', 'A share of my commission'] },
    story: { id: 'lost_deal', text: 'What made you lose your last deal?' },
    share: 'HunterX is giving agents their own website, plus requests from people looking in their area. Join the waitlist:',
  },
}
