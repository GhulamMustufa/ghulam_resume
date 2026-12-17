import { ImageResponse } from 'next/og'

export const alt = 'Ghulam Mustafa — AI Engineer, Senior Full-Stack & Mobile Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Ledger & Gate light theme share image (paper / ink / ledger green / amber).
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '1200px', height: '630px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#F7F5F0', padding: '64px 76px', fontFamily: 'system-ui, -apple-system, sans-serif', borderTop: '14px solid #0E7C5B' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', color: '#0E7C5B', fontSize: '19px', fontWeight: 700, letterSpacing: '4px', marginBottom: '30px' }}>AI ENGINEER · KUALA LUMPUR</div>
          <div style={{ display: 'flex', color: '#101418', fontFamily: 'Georgia, serif', fontSize: '84px', fontWeight: 700, lineHeight: '1.05', marginBottom: '20px' }}>Ghulam Mustafa</div>
          <div style={{ display: 'flex', color: '#3F4750', fontSize: '30px', fontWeight: 600, marginBottom: '16px' }}>AI Engineer · Senior Full-Stack &amp; Mobile Engineer</div>
          <div style={{ display: 'flex', color: '#101418', fontSize: '34px', fontWeight: 500, lineHeight: '1.3' }}>I build AI agents &amp; RAG that don&apos;t break production.</div>
        </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ display: 'flex', padding: '12px 22px', border: '1.5px solid #D8D2C2', borderRadius: '6px', background: '#FFFFFF', color: '#3F4750', fontSize: '20px', fontWeight: 600 }}>AI Suggests</div>
        <div style={{ display: 'flex', color: '#D97706', fontSize: '24px', fontWeight: 700 }}>→</div>
        <div style={{ display: 'flex', padding: '12px 22px', border: '1.5px solid #D97706', borderRadius: '6px', background: '#FDF6E9', color: '#92400E', fontSize: '20px', fontWeight: 600 }}>Code Checks</div>
        <div style={{ display: 'flex', color: '#0E7C5B', fontSize: '24px', fontWeight: 700 }}>→</div>
        <div style={{ display: 'flex', padding: '12px 22px', border: '1.5px solid #0E7C5B', borderRadius: '6px', background: '#0E7C5B', color: '#FFFFFF', fontSize: '20px', fontWeight: 600 }}>Human Approves ✓</div>
      </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1.5px solid #E3DED2', paddingTop: '26px' }}>
          <div style={{ display: 'flex', color: '#3F4750', fontSize: '20px' }}>React · React Native · Next.js · Node.js</div>
          <div style={{ display: 'flex', color: '#0E7C5B', fontSize: '22px', fontWeight: 700 }}>ghulam-mustafa.com</div>
        </div>
      </div>
    ),
    size,
  )
}
