import * as React from 'react'
import { ArrowLeft, ChevronsUpDown, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * The tool register's form kit: the app's dense settings screens (automation
 * templates first), shadcn-style parts on the `.tool` tokens in global.css.
 * Flat: three grounds (screen, card, input well), 1px hairlines, radii 10
 * (cards) / 8 (wells, chips) / pill (switch, segmented) / --radius (back
 * button). Lime only on a selected day, an ON switch and a focused input.
 * No uppercase, no letter-spacing, no glow, no landing parts. Sized like the
 * software page's app mocks (13px type, 34px wells), not like the phone app
 * at 1:1 — inside a page column that read far too big.
 *
 * Note: the site has its own `.block` class, so nothing here uses
 * Tailwind's `block`; lines stack inside flex columns instead.
 */

const LABEL = 'text-[13px] font-medium leading-snug text-foreground'
const VALUE = 'text-[13px] font-normal text-foreground placeholder:text-tool-muted'
const WELL =
  'flex h-[34px] items-center gap-[.45rem] rounded-[8px] border border-tool-line bg-tool-well transition-[border-color,box-shadow] duration-fast ease-out'
const ICON = 'h-[14px] w-[14px] flex-none text-tool-muted'
const DISABLED = 'has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-35'

// ── layout ──

/** A whole screen: ghost back button and title, then the stack of groups. */
export function ToolScreen({ title, backLabel, onBack, className, children }: { title: string; backLabel: string; onBack?: () => void; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('tool mx-auto flex w-full max-w-[40rem] flex-col gap-3 bg-tool-ground px-3.5 pb-6 pt-3', className)}>
      <header className="flex items-center gap-[.6rem] px-1 pb-2 pt-1">
        <button
          type="button"
          aria-label={backLabel}
          onClick={onBack}
          className="grid h-7 w-7 flex-none place-items-center rounded-[var(--radius)] text-foreground transition-colors duration-fast hover:bg-white/[.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <h2 className="m-0 text-[15px] font-medium tracking-[-.01em] text-foreground">{title}</h2>
      </header>
      {children}
    </div>
  )
}

/** A grouped block; its heading, when it has one, sits on the screen ground above the card. */
export function ToolGroup({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-[.6rem]">
      {title && <h3 className={cn('m-0', LABEL)}>{title}</h3>}
      <ToolCard>{children}</ToolCard>
    </section>
  )
}

export function ToolCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('flex flex-col gap-[.8rem] rounded-[10px] border border-tool-line bg-tool-card px-[.9rem] py-[.85rem]', className)}>{children}</div>
}

/** Two fields side by side that stack on narrow widths. */
export function ToolRow({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-x-4 gap-y-[.8rem]">{children}</div>
}

/** Label over control. Pass `htmlFor` when the control is a single input; groups get `as="fieldset"`. */
export function ToolField({ label, htmlFor, as = 'div', children }: { label: string; htmlFor?: string; as?: 'div' | 'fieldset'; children: React.ReactNode }) {
  const Root = as
  return (
    <Root className="m-0 flex min-w-0 flex-col gap-[.35rem] border-0 p-0">
      {as === 'fieldset' ? (
        <legend className={cn('mb-[.35rem] p-0', LABEL)}>{label}</legend>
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
        'px-3 focus-within:border-primary focus-within:shadow-[0_0_0_1px_hsl(var(--primary))]',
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
    <button type="button" id={id} aria-label={label} className={cn(WELL, 'w-full px-3 text-left focus-visible:border-primary focus-visible:shadow-[0_0_0_1px_hsl(var(--primary))] focus-visible:outline-none')}>
      <span className="flex min-w-0 flex-1 items-center gap-[.3rem] whitespace-nowrap text-[13px] font-normal">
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
    <div className="grid grid-cols-3 gap-[.4rem]">
      {(['h', 'm', 's'] as const).map((k) => (
        <div key={k} className={cn(WELL, DISABLED, 'px-[.6rem] focus-within:border-primary')}>
          <input
            type="text"
            inputMode="numeric"
            aria-label={labels[k]}
            value={value[k]}
            placeholder="0"
            onChange={(e) => onChange({ ...value, [k]: e.target.value.replace(/\D/g, '').slice(0, 2) })}
            className={cn('w-0 min-w-0 flex-1 border-0 bg-transparent p-0 outline-none focus-visible:outline-none', VALUE)}
          />
          <i className="flex-none text-[11px] font-normal not-italic text-tool-muted" aria-hidden>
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
    <label htmlFor={id} className={cn('flex cursor-pointer items-start gap-[.6rem]', disabled && 'cursor-not-allowed opacity-35')}>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? `${id}-d` : undefined}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          'relative h-5 w-9 flex-none rounded-full border-0 p-0 transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-bright)] disabled:cursor-not-allowed',
          checked ? 'bg-primary' : 'bg-tool-off',
        )}
      >
        <span
          className={cn('absolute left-[2px] top-[2px] h-4 w-4 rounded-full bg-tool-well transition-transform duration-fast ease-pop', checked && 'translate-x-4')}
          aria-hidden
        />
      </button>
      <span className="flex min-w-0 flex-col pt-[.1rem]">
        <span className={LABEL}>{label}</span>
        {description && (
          <span id={`${id}-d`} className="mt-[.2rem] text-[12px] font-normal leading-[1.45] text-tool-muted">
            {description}
          </span>
        )}
      </span>
    </label>
  )
}

/** The week as seven toggle chips on one row, sharing the width. `days` are the one-letter names, in order. */
export function ToolDays({ days, names, value, onChange }: { days: string[]; names: string[]; value: boolean[]; onChange: (v: boolean[]) => void }) {
  return (
    <div className="grid w-full max-w-[18.5rem] grid-cols-7 gap-[.35rem]">
      {days.map((d, i) => (
        <button
          key={i}
          type="button"
          aria-pressed={value[i]}
          aria-label={names[i]}
          onClick={() => onChange(value.map((v, j) => (j === i ? !v : v)))}
          className={cn(
            'grid h-[34px] w-full min-w-0 place-items-center rounded-[8px] border text-[13px] font-medium transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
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
    <div role="radiogroup" aria-label={label} className="grid auto-cols-fr grid-flow-col rounded-full border border-tool-line bg-tool-well p-[3px]">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          onClick={() => onChange(o.value)}
          className={cn(
            'h-7 rounded-full border-0 text-[13px] font-medium transition-colors duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            o.value === value ? 'bg-tool-thumb text-foreground' : 'bg-transparent text-tool-muted hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
