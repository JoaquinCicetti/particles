/* eslint-disable react-refresh/only-export-components --
   ART and artHeight describe the drawings the component places; the figures
   need both, and splitting them would separate a drawing from its size. */

import deviceRaw from './media/device.svg?raw'
import extenderRaw from './media/extender.svg?raw'
import controlRaw from './media/control.svg?raw'
import sensorRaw from './media/sensor.svg?raw'

/**
 * The client's isometric line drawings of the hardware, inlined into the
 * page's own SVG figures so they take the figure's colour and can sit under
 * its wires. Each file is a single Illustrator layer of black strokes with a
 * shared `.cls-1` class; that class is turned into attributes here so several
 * drawings can share one <svg> without their <style> blocks fighting.
 */

export type Art = { viewBox: { w: number; h: number }; markup: string }

const parse = (raw: string): Art => {
  const vb = /viewBox="([\d. ]+)"/.exec(raw)?.[1].split(' ').map(Number) ?? [0, 0, 100, 100]
  const markup = raw
    .slice(raw.indexOf('>', raw.indexOf('<svg')) + 1, raw.lastIndexOf('</svg>'))
    .replace(/<defs>[\s\S]*?<\/defs>/, '')
    .replace(/\s(id|data-name)="[^"]*"/g, '')
    .replace(/class="cls-1"/g, 'fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"')
  return { viewBox: { w: vb[2], h: vb[3] }, markup }
}

/** the Growcast + unit (three ports, antenna), the extender (six RJ45), a control module, a sensor module */
export const ART = {
  device: parse(deviceRaw),
  extender: parse(extenderRaw),
  control: parse(controlRaw),
  sensor: parse(sensorRaw),
}

/** A drawing placed in a figure: `w` wide, its top-left at (x, y), keeping its aspect. */
export function LineArt({ art, x, y, w, opacity = 0.9 }: { art: Art; x: number; y: number; w: number; opacity?: number }) {
  const s = w / art.viewBox.w
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity} dangerouslySetInnerHTML={{ __html: art.markup }} />
}

/** the height a drawing takes at width `w` */
export const artHeight = (art: Art, w: number) => (w / art.viewBox.w) * art.viewBox.h
