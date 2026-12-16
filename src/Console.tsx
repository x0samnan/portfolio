import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'

type Preference = 'theme' | 'surface'

function usePreference<T extends string>(name: Preference, values: readonly T[], fallback: T) {
  const [value, setValue] = useState<T>(() => {
    const initial = document.documentElement.dataset[name]
    return values.includes(initial as T) ? initial as T : fallback
  })
  useEffect(() => {
    document.documentElement.dataset[name] = value
    try { localStorage.setItem('portfolio-' + name, value) } catch { /* Storage may be unavailable. */ }
  }, [name, value])
  return [value, setValue] as const
}

export function Appearance() {
  const [theme, setTheme] = usePreference('theme', ['light', 'dark'] as const, 'dark')
  const [surface, setSurface] = usePreference('surface', ['glass', 'opaque'] as const, 'glass')
  return (
    <div className="appearance" role="group" aria-label="Appearance">
      <button type="button" role="switch" aria-label="Dark mode" aria-checked={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        <span className="switch-track" aria-hidden="true" /><span>Dark mode</span><span className="switch-value">{theme === 'dark' ? 'On' : 'Off'}</span>
      </button>
      <button type="button" role="switch" aria-label="Liquid glass" aria-checked={surface === 'glass'} onClick={() => setSurface(surface === 'glass' ? 'opaque' : 'glass')}>
        <span className="switch-track" aria-hidden="true" /><span>Liquid glass</span><span className="switch-value">{surface === 'glass' ? 'On' : 'Off'}</span>
      </button>
    </div>
  )
}

export function IntroNotice() {
  const [visible, setVisible] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try { return sessionStorage.getItem('portfolio-intro-seen') !== '1' } catch { return true }
  })
  function dismiss() {
    setVisible(false)
    try { sessionStorage.setItem('portfolio-intro-seen', '1') } catch { /* Storage optional. */ }
  }
  useEffect(() => {
    if (!visible) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const timer = window.setTimeout(dismiss, 640)
    const keyboard = () => dismiss()
    const skipIfReduced = () => { if (reduced.matches) dismiss() }
    window.addEventListener('keydown', keyboard, { once: true })
    reduced.addEventListener('change', skipIfReduced)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', keyboard)
      reduced.removeEventListener('change', skipIfReduced)
    }
  }, [visible])
  if (!visible) return null
  return <div className="intro-notice" aria-hidden="true"><span>ss / portfolio ready</span><i /></div>
}

export function ScrollMeter() {
  const line = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const range = document.documentElement.scrollHeight - innerHeight
      if (line.current) line.current.style.transform = 'scaleX(' + (range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0) + ')'
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(update) }
    const resize = new ResizeObserver(queue)
    resize.observe(document.body)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    update()
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return <div className="scroll-meter" aria-hidden="true"><div ref={line} /></div>
}

const replies = {
  help: 'Commands: whoami, work, stack, contact, hint, clear. Use ↑ or ↓ to revisit an earlier command.',
  whoami: 'Samnan Siddique. Full-stack engineer and co-founder of Everlabs Global in Kathmandu.',
  work: 'Selected work: the live Everlabs scope estimator, Revup’s public site source, and smaller experiments in the Lab.',
  stack: 'React, Next.js, TypeScript, Node.js, REST APIs. The Lab also includes a Python classification notebook.',
  contact: 'Business email: samnan@everlabsglobal.com. The Contact section has GitHub and LinkedIn links.',
  hint: 'A Himalayan red panda seems to be behind the console. Its callsign rhymes with “much”.',
  clutch: 'Clutch is online. Red panda status: headset on, tail fluffy, absolutely not saving that last round.',
} as const

type Entry = { id: number; prompt: string; output: string }
const quickCommands = ['help', 'work', 'hint'] as const

export function Terminal() {
  const [command, setCommand] = useState('')
  const [entries, setEntries] = useState<Entry[]>([])
  const [clearCount, setClearCount] = useState(0)
  const history = useRef<string[]>([])
  const historyIndex = useRef<number | null>(null)
  const entryId = useRef(0)
  const display = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const log = display.current
    if (log) log.scrollTop = log.scrollHeight
  }, [entries, clearCount])
  function run(value: string) {
    const raw = value.trim()
    if (!raw) return
    const key = raw.toLowerCase()
    history.current = [...history.current.slice(-19), raw]
    historyIndex.current = null
    setCommand('')
    if (key === 'clear') { setEntries([]); setClearCount(count => count + 1); return }
    const output = Object.prototype.hasOwnProperty.call(replies, key)
      ? replies[key as keyof typeof replies]
      : 'Unknown command. Type help to see the available commands.'
    const id = entryId.current++
    setEntries(old => [...old.slice(-11), { id, prompt: raw, output }])
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    run(command)
  }
  function recall(event: KeyboardEvent<HTMLInputElement>) {
    const values = history.current
    if ((event.key !== 'ArrowUp' && event.key !== 'ArrowDown') || !values.length) return
    event.preventDefault()
    const next = event.key === 'ArrowUp'
      ? Math.max(0, (historyIndex.current ?? values.length) - 1)
      : Math.min(values.length, (historyIndex.current ?? values.length) + 1)
    historyIndex.current = next === values.length ? null : next
    setCommand(values[next] ?? '')
  }
  return (
    <section className="terminal skin" aria-labelledby="terminal-title">
      <div className="terminal-top">
        <h2 id="terminal-title"><span aria-hidden="true">›_</span> samnan.console</h2>
        <span className="terminal-status"><i aria-hidden="true" /> Local demo</span>
      </div>
      <div className="terminal-log" role="log" aria-label="Command output" aria-live="polite" aria-relevant="additions text" tabIndex={0} ref={display}>
        {!entries.length && <p key={clearCount}>{clearCount ? 'Console cleared.' : 'Portfolio console online.'} <span>Type help to get started.</span></p>}
        {entries.map(entry => <div className="terminal-entry" key={entry.id}><p className="terminal-command"><span aria-hidden="true">$ </span>{entry.prompt}</p><p>{entry.output}</p></div>)}
      </div>
      <form className="terminal-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="terminal-input">Terminal command</label>
        <span aria-hidden="true">$</span>
        <input id="terminal-input" ref={input} value={command} onChange={event => setCommand(event.target.value)} onKeyDown={recall} placeholder="help" maxLength={80} autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" />
        <button type="submit">Run</button>
      </form>
      <div className="terminal-quick" role="group" aria-label="Suggested commands">
        {quickCommands.map(item => <button type="button" key={item} onClick={() => { run(item); input.current?.focus({ preventScroll: true }) }}>{item}</button>)}
      </div>
    </section>
  )
}

export function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens in a new tab)</span></a>
}
