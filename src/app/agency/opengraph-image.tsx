import { ImageResponse } from 'next/og'

export const alt = 'GM Labs — Safe AI Pilot in 7 days, USD 750–1,500'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Ledger & Gate light theme share image (paper / ink / ledger green / amber).
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '1200px', height: '630px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#F7F5F0', padding: '64px 76px', fontFamily: 'system-ui, -apple-system, sans-serif', borderTop: '14px solid #0E7C5B' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignSelf: 'flex-start', padding: '10px 20px', border: '1.5px solid #D97706', borderRadius: '6px', background: '#FDF6E9', color: '#92400E', fontSize: '18px', fontWeight: 700, letterSpacing: '3px', marginBottom: '34px' }}>SAFE AI PILOT · 7 DAYS · USD 750–1,500</div>
          <div style={{ display: 'flex', color: '#101418', fontFamily: 'Georgia, serif', fontSize: '84px', fontWeight: 700, lineHeight: '1.05', marginBottom: '20px' }}>GM Labs</div>
          <div style={{ display: 'flex', color: '#101418', fontSize: '38px', fontWeight: 600, lineHeight: '1.3', marginBottom: '14px' }}>Ship one safe AI workflow in 7 days.</div>
          <div style={{ display: 'flex', color: '#3F4750', fontSize: '26px' }}>Fixed scope · Guardrails, evals &amp; human approval · Founder-led</div>
        </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ display: 'flex', padding: '12px 22px', border: '1.5px solid #D8D2C2', borderRadius: '6px', background: '#FFFFFF', color: '#3F4750', fontSize: '20px', fontWeight: 600 }}>AI Suggests</div>
        <div style={{ display: 'flex', color: '#D97706', fontSize: '24px', fontWeight: 700 }}>→</div>
        <div style={{ display: 'flex', padding: '12px 22px', border: '1.5px solid #D97706', borderRadius: '6px', background: '#FDF6E9', color: '#92400E', fontSize: '20px', fontWeight: 600 }}>Code Checks</div>
        <div style={{ display: 'flex', color: '#0E7C5B', fontSize: '24px', fontWeight: 700 }}>→</div>
        <div style={{ display: 'flex', padding: '12px 22px', border: '1.5px solid #0E7C5B', borderRadius: '6px', background: '#0E7C5B', color: '#FFFFFF', fontSize: '20px', fontWeight: 600 }}>Human Approves ✓</div>
      </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1.5px solid #E3DED2', paddingTop: '26px' }}>
          <div style={{ display: 'flex', color: '#3F4750', fontSize: '20px' }}>React Native · Next.js · Node.js · AI Agents &amp; RAG</div>
          <div style={{ display: 'flex', color: '#0E7C5B', fontSize: '22px', fontWeight: 700 }}>agency.ghulam-mustafa.com</div>
        </div>
      </div>
    ),
    size,
  )
}
