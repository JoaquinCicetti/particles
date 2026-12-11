/* eslint-disable react-refresh/only-export-components --
   HW_ICONS is shared with the figures, which draw the same glyphs inside
   their own SVGs; the cost is HMR for this one file. */

/**
 * Line glyphs for the installation section, 24 × 24, stroke = currentColor:
 * the places Growcast is installed and the electrical board it goes in.
 */
export const HW_ICONS = {
  // a silo: cylinder, cone roof, legs
  silo: 'M6 9h12v9H6zM4 9l8-5 8 5M8 18v3M16 18v3M12 4V2',
  // a room / plant: gabled shed with a door
  room: 'M3 11l9-7 9 7v10H3zM10 21v-6h4v6',
  // a milk churn
  dairy: 'M9 4h6v3H9zM7 7h10l1 4v10H6V11zM6 11h12',
  // a wedge of cheese
  cheese: 'M3 15l9-9 9 9v4H3zM3 15h18M9 12h.01M13 10h.01M11 15h.01',
  // irrigation: a drop over a pipe with a valve
  irrigation: 'M12 3c2.5 3 4 5 4 7a4 4 0 0 1-8 0c0-2 1.5-4 4-7zM3 19h18M12 14v5M9 21h6',
  // an electrical board: enclosure, door seam, handle, two LEDs
  board: 'M4 3h16v18H4zM8 3v18M16 10v4M10.5 8h.01M13 8h.01',
  // a fan / aerator
  fan: 'M12 12a3 3 0 1 0 0-.01M12 9c0-4-3-5-3-5s-2 2 0 4M15 12c4 0 5-3 5-3s-2-2-4 0M12 15c0 4 3 5 3 5s2-2 0-4M9 12c-4 0-5 3-5 3s2 2 4 0',
  // a lamp
  lamp: 'M9 17h6M10 20h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.5 1.1.5 1.1h6s0-.7.5-1.1A6 6 0 0 0 12 3z',
  // a pump: housing and outlet
  pump: 'M4 10a5 5 0 1 0 10 0 5 5 0 0 0-10 0zM9 5V3M14 10h6v4M4 15v5h10v-5',
  // a cloud
  cloud: 'M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 11.5 3.5 3.5 0 0 0 7 18z',
} as const

export type HwIconKey = keyof typeof HW_ICONS

export function HwIcon({ name, size = 18 }: { name: HwIconKey; size?: number }) {
  return (
    <svg className="hw-icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={HW_ICONS[name]} />
    </svg>
  )
}
