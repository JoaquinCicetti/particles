import * as React from 'react'
import { ArrowLeft, ChevronsUpDown, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * The tool register's form kit: the app's dense settings screens (automation
 * templates first), shadcn-style parts on the `.tool` tokens in global.css.
 * Flat: three grounds (screen, card, input well), 1px hairlines, radii 16
 * (cards) / 12 (wells, chips) / pill (switch, segmented) / --radius (back
 * button). Lime only on a selected day, an ON switch and a focused input.
 * No uppercase, no letter-spacing, no glow, no landing parts.
 *
 * Note: the site has its own `.block` class, so nothing here uses
 * Tailwind's `block`; lines stack inside flex columns instead.
 */

const LABEL = 'text-[17px] font-medium leading-snug text-foreground'
const VALUE = 'text-[17px] font-light text-foreground placeholder:text-tool-muted'
const WELL =
  'flex h-[52px] items-center gap-[.6rem] rounded-[12px] border border-tool-line bg-tool-well transition-[border-color,box-shadow] duration-fast ease-out'
const ICON = 'h-[18px] w-[18px] flex-none text-tool-muted'
const DISABLED = 'has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-35'

// ── layout ──

/** A whole screen: ghost back button and title, then the stack of groups. */
export function ToolScreen({ title, backLabel, onBack, className, children }: { title: string; backLabel: string; onBack?: () => void; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('tool mx-auto flex w-full max-w-[46rem] flex-col gap-4 bg-tool-ground px-5 pb-12 pt-5', className)}>
      <header className="flex items-center gap-[1.1rem] px-2 pb-5 pt-3">
        <button
          type="button"
          aria-label={backLabel}
          onClick={onBack}
          className="grid h-9 w-9 flex-none place-items-center rounded-[var(--radius)] text-foreground transition-colors duration-fast hover:bg-white/[.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>
        <h2 className="m-0 text-2xl font-medium tracking-[-.01em] text-foreground">{title}</h2>
      </header>
      {children}
    </div>
  )
}

/** A grouped block; its heading, when it has one, sits on the screen ground above the card. */
export function ToolGroup({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-[1.1rem]">
      {title && <h3 className={cn('m-0', LABEL)}>{title}</h3>}
      <ToolCard>{children}</ToolCard>
    </section>
  )
}

export function ToolCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('flex flex-col gap-[1.15rem] rounded-[16px] border border-tool-line bg-tool-card px-[1.4rem] py-[1.35rem]', className)}>{children}</div>
}

/** Two fields side by side that stack on narrow widths. */
export function ToolRow({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-x-6 gap-y-[1.15rem]">{children}</div>
}

/** Label over control. Pass `htmlFor` when the control is a single input; groups get `as="fieldset"`. */
export function ToolField({ label, htmlFor, as = 'div', children }: { label: string; htmlFor?: string; as?: 'div' | 'fieldset'; children: React.ReactNode }) {
  const Root = as
  return (
    <Root className="m-0 flex min-w-0 flex-col gap-[.55rem] border-0 p-0">
      {as === 'fieldset' ? (
        <legend className={cn('mb-[.55rem] p-0', LABEL)}>{label}</legend>
      ) : (
        <label htmlFor={htmlFor} className={LABEL}>
          {label}
        </label>
      )}
      {children}
    </Root>
  )
}

// ── inputs ──

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  /** a trailing glyph: the clock of a time field, the chevrons of a picker */
  trailing?: 'clock' | 'chevrons'
  /** draw the focused edge without focus (a static figure's highlighted field) */
  highlight?: boolean
}

/** A single-line well. Time fields are plain text with a clock glyph: no browser picker chrome. */
export const ToolInput = React.forwardRef<HTMLInputElement, InputProps>(function ToolInput({ trailing, highlight, className, ...props }, ref) {
  return (
    <div
      className={cn(
        WELL,
        DISABLED,
        'px-4 focus-within:border-primary focus-within:shadow-[0_0_0_1px_hsl(var(--primary))]',
        highlight && 'border-primary shadow-[0_0_0_1px_hsl(var(--primary))]',
        className,
      )}
    >
      <input ref={ref} className={cn('min-w-0 flex-1 border-0 bg-transparent p-0 outline-none focus-visible:outline-none disabled:cursor-not-allowed', VALUE)} {...props} />
      {trailing === 'clock' && <Clock className={ICON} strokeWidth={1.3} aria-hidden />}
      {trailing === 'chevrons' && <ChevronsUpDown className={ICON} strokeWidth={1.3} aria-hidden />}
    </div>
  )
})

/**
 * A picked value shown as its path: ancestors muted, the leaf white, `/`
 * between. The leaf never truncates; when space runs out the ancestors give
 * way from the left («…Sensor THC / CO2»).
 */
export function ToolPath({ id, segments, label }: { id?: string; segments: string[]; label?: string }) {
  const leaf = segments[segments.length - 1]
  const trail = segments.slice(0, -1)
  const sep = (
    <span className="flex-none text-tool-sep" aria-hidden>
      /
    </span>
  )
  return (
    <button type="button" id={id} aria-label={label} className={cn(WELL, 'w-full px-4 text-left focus-visible:border-primary focus-visible:shadow-[0_0_0_1px_hsl(var(--primary))] focus-visible:outline-none')}>
      <span className="flex min-w-0 flex-1 items-center gap-[.4rem] whitespace-nowrap text-[17px] font-light">
        {trail.length > 0 && (
          <>
            {/* rtl only moves the ellipsis to the start; the bdi keeps the words in reading order */}
            <span className="min-w-0 overflow-hidden text-ellipsis text-left text-tool-muted [direction:rtl]">
              <bdi dir="ltr">
                {trail.map((t, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span className="text-tool-sep"> / </span>}
                    {t}
                  </React.Fragment>
                ))}
              </bdi>
            </span>
            {sep}
          </>
        )}
        <span className="flex-none text-foreground">{leaf}</span>
      </span>
      <ChevronsUpDown className={ICON} strokeWidth={1.3} aria-hidden />
    </button>
  )
}

export type Duration = { h: string; m: string; s: string }

/** Hours, minutes and seconds in three equal wells; digits only, no spinners. */
export function ToolDuration({ value, onChange, units = { h: 'H', m: 'M', s: 'S' }, labels }: { value: Duration; onChange: (v: Duration) => void; units?: Duration; labels: Duration }) {
  return (
    <div className="grid grid-cols-3 gap-[.6rem]">
      {(['h', 'm', 's'] as const).map((k) => (
        <div key={k} className={cn(WELL, DISABLED, 'px-[.85rem] focus-within:border-primary')}>
          <input
            type="text"
            inputMode="numeric"
            aria-label={labels[k]}
            value={value[k]}
            placeholder="0"
            onChange={(e) => onChange({ ...value, [k]: e.target.value.replace(/\D/g, '').slice(0, 2) })}
            className={cn('w-0 min-w-0 flex-1 border-0 bg-transparent p-0 outline-none focus-visible:outline-none', VALUE)}
          />
          <i className="flex-none text-[15px] font-normal not-italic text-tool-muted" aria-hidden>
            {units[k]}
          </i>
        </div>
      ))}
    </div>
  )
}

// ── choices ──

/** A switch row: the whole row is the label; an optional helper line under it. */
export function ToolSwitch({ checked, onCheckedChange, label, description, disabled }: { checked: boolean; onCheckedChange: (v: boolean) => void; label: string; description?: string; disabled?: boolean }) {
  const id = React.useId()
  return (
    <label htmlFor={id} className={cn('flex cursor-pointer items-start gap-[.9rem]', disabled && 'cursor-not-allowed opacity-35')}>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? `${id}-d` : undefined}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          'relative h-7 w-[52px] flex-none rounded-full border-0 p-0 transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-bright)] disabled:cursor-not-allowed',
          checked ? 'bg-primary' : 'bg-tool-off',
        )}
      >
        <span
          className={cn('absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-tool-well transition-transform duration-fast ease-pop', checked && 'translate-x-6')}
          aria-hidden
        />
      </button>
      <span className="flex min-w-0 flex-col pt-[.05rem]">
        <span className={LABEL}>{label}</span>
        {description && (
          <span id={`${id}-d`} className="mt-[.3rem] text-[15px] font-light leading-[1.5] text-tool-muted">
            {description}
          </span>
        )}
      </span>
    </label>
  )
}

/** The week as seven toggle chips. `days` are the one-letter names, in order. */
export function ToolDays({ days, names, value, onChange }: { days: string[]; names: string[]; value: boolean[]; onChange: (v: boolean[]) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {days.map((d, i) => (
        <button
          key={i}
          type="button"
          aria-pressed={value[i]}
          aria-label={names[i]}
          onClick={() => onChange(value.map((v, j) => (j === i ? !v : v)))}
          className={cn(
            'grid h-[52px] w-[52px] place-items-center rounded-[12px] border text-[17px] font-medium transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            value[i] ? 'border-primary bg-primary text-tool-ink' : 'border-tool-line bg-tool-well text-tool-muted hover:bg-tool-hover hover:text-foreground',
          )}
        >
          {d}
        </button>
      ))}
    </div>
  )
}

/** Two (or more) exclusive options on a pill track; the active one a muted olive thumb. */
export function ToolSegmented<T extends string>({ options, value, onChange, label }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="grid auto-cols-fr grid-flow-col rounded-full border border-tool-line bg-tool-well p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          onClick={() => onChange(o.value)}
          className={cn(
            'h-11 rounded-full border-0 text-[17px] font-medium transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            o.value === value ? 'bg-tool-thumb text-foreground' : 'bg-transparent text-tool-muted hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
