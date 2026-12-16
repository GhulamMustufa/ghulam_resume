export function GateRail() {
  const steps = [
    { n: '01 · AI', label: 'Suggests', color: 'var(--color-text-secondary)' },
    { n: '02 · CODE', label: 'Checks ✓', color: 'var(--color-accent-text)' },
    { n: '03 · HUMAN', label: 'Approves', color: 'var(--color-amber)' },
  ]
  return (
    <div className="gate-rail" aria-label="Safe AI by design: AI suggests, code checks, human approves">
      {steps.map((s, i) => (
        <>
          {i > 0 && <span key={`a${i}`} className="gate-arrow" aria-hidden="true" style={{ color: 'var(--color-text-muted)' }}>→</span>}
          <div key={s.n} className="gate-step">
            <small style={{ color: s.color }}>{s.n}</small>
            <div style={{ fontWeight: 700, color: 'var(--color-text-main)' }}>{s.label}</div>
          </div>
        </>
      ))}
    </div>
  )
}
