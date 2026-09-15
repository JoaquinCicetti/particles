// Key parity between each defineMessages catalog and its en/pt JSON files.
// Usage: node scripts/i18n-check.mjs  (exit 1 on any missing, extra or duplicate key)
import { readFileSync } from 'node:fs'

const SETS = [
  { name: 'landing', ts: 'src/i18n/messages.ts', en: 'src/i18n/locales/en.json', pt: 'src/i18n/locales/pt.json' },
  { name: 'designer', ts: 'src/designer/i18n/messages.ts', en: 'src/designer/i18n/en.json', pt: 'src/designer/i18n/pt.json' },
  { name: 'software', ts: 'src/software/i18n/messages.ts', en: 'src/software/i18n/en.json', pt: 'src/software/i18n/pt.json' },
]

let bad = 0
for (const s of SETS) {
  const ids = [...readFileSync(s.ts, 'utf8').matchAll(/id: '([^']+)'/g)].map((m) => m[1])
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i)
  if (dup.length) {
    bad++
    console.error(`${s.name}: duplicate ids ${dup.join(', ')}`)
  }
  for (const loc of ['en', 'pt']) {
    const keys = Object.keys(JSON.parse(readFileSync(s[loc], 'utf8')))
    const missing = ids.filter((id) => !keys.includes(id))
    const extra = keys.filter((k) => !ids.includes(k))
    if (missing.length || extra.length) {
      bad++
      console.error(`${s.name}/${loc}: missing ${missing.length} [${missing.join(', ')}] extra ${extra.length} [${extra.join(', ')}]`)
    }
  }
  console.log(`${s.name}: ${ids.length} ids`)
}
process.exit(bad ? 1 : 0)
