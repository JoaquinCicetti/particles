import type { MessageDescriptor } from 'react-intl'
import { M } from '../i18n/messages'
import { S } from '../software/i18n/messages'

export type Qa = { q: MessageDescriptor; a: MessageDescriptor }

/** The hardware answers are still the mock's (flagged on the page); the software ones are verified against the product wiki. */
export const HW_FAQ: Qa[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => ({
  q: M[`hwFaq${i}Q` as keyof typeof M] as MessageDescriptor,
  a: M[`hwFaq${i}A` as keyof typeof M] as MessageDescriptor,
}))

export const SW_FAQ: Qa[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => ({
  q: S[`faq${i}Q` as keyof typeof S] as MessageDescriptor,
  a: S[`faq${i}A` as keyof typeof S] as MessageDescriptor,
}))
