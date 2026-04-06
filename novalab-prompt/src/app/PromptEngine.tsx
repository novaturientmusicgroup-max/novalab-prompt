'use client'
import { useState } from 'react'
import { ENGINE, GENRES, VOCALS, VCONV, VDESC, T, Target } from './engine'

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} style={{
      padding: '7px 13px', borderRadius: 4, cursor: 'pointer',
      fontFamily: 'monospace', fontSize: 11, letterSpacing: '0.04em',
      border: active ? `1.5px solid ${T.gold}` : `1px solid ${T.border}`,
      background: active ? `${T.gold}18` : T.surface,
      color: active ? T.goldLt : T.textMid,
      transition: 'all 0.15s', whiteSpace: 'nowrap',
    }}>{children}</button>
  )
}

function MiniBar({ val, color }: { val: number; color: string }) {
  return (
    <div style={{ flex: 1, height: 3, background: T.border, borderRadius: 2, overflow: 'hidden' }}>
      <div style={{ width: `${val}%`, height: '100%', background: color || T.gold, borderRadius: 2 }} />
    </div>
  )
}

function Card({ t, baseTempo, inputV, outputV }: { t: Target; baseTempo: number; inputV: string; outputV: string }) {
  const [open, setOpen] = useState(false)
  const [ok, setOk] = useState(false)

  const newTempo = Math.max(55, baseTempo + t.tempoDelta)
  const convKey = `${inputV}-${outputV}`
  const convText = VCONV[convKey] || ''
  const vocalDesc = VDESC[outputV]
  const prompt = t.build(newTempo, vocalDesc, convText ? `\n${convText}` : '')

  function copy() {
    navigator.clipboard.writeText(prompt)
    setOk(true)
    setTimeout(() => setOk(false), 2000)
  }

  return (
    <div
      style={{ border: `1px solid ${T.border}`, borderRadius: 8, overflow: 'hidden', background: T.card, transition: 'border-color 0.2s' }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = T.goldDk)}
      onMouseLeave={e => (e.currentTarget.style.borderColor = T.border)}
    >
      {/* Header */}
      <div style={{ padding: '13px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 6, background: `${t.color}15`, border: `1px solid ${t.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
          {t.emoji}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: T.text, fontFamily: "'Georgia', serif", marginBottom: 1 }}>{t.name}</div>
          <div style={{ fontSize: 10, color: T.textDim, fontFamily: 'monospace' }}>{t.tagline}</div>
        </div>
        <div style={{ textAlign: 'right', minWidth: 50 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: T.gold, fontFamily: 'monospace' }}>{newTempo}</div>
          <div style={{ fontSize: 9, color: T.textDim, fontFamily: 'monospace' }}>BPM</div>
        </div>
      </div>

      {/* Instruments */}
      <div style={{ padding: '0 16px 10px', display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        {t.instruments.map(i => (
          <span key={i} style={{ fontSize: 9, color: T.sandDk, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 3, padding: '2px 6px', fontFamily: 'monospace' }}>{i}</span>
        ))}
      </div>

      {/* Advanced bars */}
      <div style={{ padding: '8px 16px', borderTop: `1px solid ${T.border}`, display: 'flex', gap: 10, alignItems: 'center' }}>
        {[{ l: 'Style', v: t.advanced.style }, { l: 'Audio', v: t.advanced.audio }, { l: 'Weird', v: t.advanced.weird }].map(({ l, v }) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1 }}>
            <span style={{ fontSize: 8, color: T.textDim, fontFamily: 'monospace', minWidth: 26 }}>{l}</span>
            <MiniBar val={v} color={t.color} />
            <span style={{ fontSize: 9, color: t.color, fontFamily: 'monospace', minWidth: 20 }}>{v}%</span>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 5 }}>
          <button onClick={() => setOpen(!open)} style={{
            padding: '4px 10px', borderRadius: 3, cursor: 'pointer',
            border: `1px solid ${open ? T.goldDk : T.border}`,
            background: open ? `${T.gold}10` : 'transparent',
            color: open ? T.gold : T.textDim,
            fontSize: 9, fontFamily: 'monospace',
          }}>{open ? '▲ ẨN' : '▼ PROMPT'}</button>
          <button onClick={copy} style={{
            padding: '4px 10px', borderRadius: 3, cursor: 'pointer',
            border: `1px solid ${ok ? T.green : T.goldDk}`,
            background: ok ? `${T.green}15` : `${T.gold}10`,
            color: ok ? T.green : T.gold,
            fontSize: 9, fontFamily: 'monospace', transition: 'all 0.2s',
          }}>{ok ? '✓ OK' : 'COPY'}</button>
        </div>
      </div>

      {/* Prompt text */}
      {open && (
        <div style={{ borderTop: `1px solid ${T.border}`, padding: '14px 16px', background: '#0a0806' }}>
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontSize: 10.5, lineHeight: 1.85, color: '#9a7a58', fontFamily: 'monospace', borderLeft: `2px solid ${T.goldDk}`, paddingLeft: 12 }}>
            {prompt}
          </pre>
          <div style={{ marginTop: 10, padding: '8px 12px', background: `${t.color}08`, border: `1px solid ${t.color}20`, borderRadius: 4, fontSize: 10, color: T.textDim, fontFamily: 'monospace', lineHeight: 1.7 }}>
            <span style={{ color: t.color }}>Advanced (Suno Studio):</span>{' '}
            Style <strong style={{ color: T.sand }}>{t.advanced.style}%</strong> ·
            Audio <strong style={{ color: T.sand }}>{t.advanced.audio}%</strong> ·
            Weirdness <strong style={{ color: T.sand }}>{t.advanced.weird}%</strong> ·
            Lyrics: <strong style={{ color: T.sand }}>Manual</strong> ·
            Loudness: <strong style={{ color: T.sand }}>−14 LUFS</strong> · TP −1 dB
          </div>
        </div>
      )}
    </div>
  )
}

export default function PromptEngine() {
  const [genre, setGenre] = useState('')
  const [tempo, setTempo] = useState(72)
  const [inputV, setInputV] = useState('male')
  const [outputV, setOutputV] = useState('male')
  const [generated, setGenerated] = useState(false)

  const targets = genre ? (ENGINE[genre]?.targets || []) : []
  const genreInfo = ENGINE[genre]

  return (
    <div style={{ minHeight: '100vh', background: T.bg, color: T.text, fontFamily: "'Georgia', serif" }}>
      {/* Grain */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', opacity: 0.02, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
      {/* Gold top line */}
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent, ${T.gold}, transparent)` }} />

      {/* HEADER */}
      <div style={{ padding: '20px 28px 16px', background: `linear-gradient(180deg, #121009 0%, ${T.bg} 100%)` }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 8, letterSpacing: '0.4em', color: T.goldDk, fontFamily: 'monospace', textTransform: 'uppercase', marginBottom: 6 }}>
              ViAM × NovaLAB — AI Phái Sinh Engine
            </div>
            <h1 style={{ margin: 0, fontSize: 21, color: T.sand, letterSpacing: '-0.01em', fontWeight: 400 }}>
              Suno Prompt Generator
            </h1>
            <div style={{ fontSize: 11, color: T.textDim, marginTop: 3, fontFamily: 'monospace' }}>
              Mô tả bài gốc → AI tư vấn hướng chuyển đổi + prompt hoàn chỉnh
            </div>
          </div>
          <div style={{ textAlign: 'center', padding: '8px 14px', background: `${T.gold}0a`, border: `1px solid ${T.goldDk}`, borderRadius: 6 }}>
            <div style={{ fontSize: 11, color: T.gold, fontFamily: 'monospace', letterSpacing: '0.1em' }}>TARGET</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: T.goldLt, fontFamily: 'monospace' }}>200M</div>
            <div style={{ fontSize: 9, color: T.textDim, fontFamily: 'monospace' }}>VND / AI PHÁI SINH</div>
          </div>
        </div>
        <div style={{ height: 1, background: `linear-gradient(90deg, ${T.goldDk}, transparent)` }} />
      </div>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 120px)' }}>

        {/* LEFT PANEL */}
        <div style={{ width: 294, minWidth: 294, borderRight: `1px solid ${T.border}`, padding: '18px', overflowY: 'auto' }}>

          {/* Genre */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 9, color: T.gold, fontFamily: 'monospace', letterSpacing: '0.2em', marginBottom: 10, textTransform: 'uppercase' }}>01 — Thể loại gốc</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {GENRES.map(g => (
                <Pill key={g.v} active={genre === g.v} onClick={() => { setGenre(g.v); setGenerated(false) }}>{g.l}</Pill>
              ))}
            </div>
            {genreInfo && (
              <div style={{ marginTop: 8, fontSize: 10, color: T.textDim, fontFamily: 'monospace', lineHeight: 1.5, padding: '6px 8px', background: T.surface, border: `1px solid ${T.border}`, borderRadius: 4 }}>
                {genreInfo.desc}
              </div>
            )}
          </div>

          {/* Tempo */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 9, color: T.gold, fontFamily: 'monospace', letterSpacing: '0.2em', marginBottom: 10, textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' }}>
              <span>02 — Tempo gốc</span>
              <span style={{ color: T.goldLt }}>{tempo} BPM</span>
            </div>
            <input type="range" min={50} max={160} value={tempo} onChange={e => { setTempo(+e.target.value); setGenerated(false) }} style={{ width: '100%', accentColor: T.gold }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 8, color: T.textDim, fontFamily: 'monospace', marginTop: 4 }}>
              <span>50 Rất chậm</span><span>160 Nhanh</span>
            </div>
          </div>

          {/* Vocal */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 9, color: T.gold, fontFamily: 'monospace', letterSpacing: '0.2em', marginBottom: 10, textTransform: 'uppercase' }}>03 — Giọng hát</div>
            <div style={{ fontSize: 9, color: T.textDim, fontFamily: 'monospace', marginBottom: 5 }}>Input (bài gốc)</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
              {VOCALS.map(v => <Pill key={v.v} active={inputV === v.v} onClick={() => { setInputV(v.v); setGenerated(false) }}>{v.l}</Pill>)}
            </div>
            <div style={{ fontSize: 9, color: T.textDim, fontFamily: 'monospace', marginBottom: 5 }}>Output (bản mới)</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {VOCALS.map(v => <Pill key={v.v} active={outputV === v.v} onClick={() => { setOutputV(v.v); setGenerated(false) }}>{v.l}</Pill>)}
            </div>
          </div>

          {/* CTA */}
          <button onClick={() => setGenerated(true)} disabled={!genre} style={{
            width: '100%', padding: '12px',
            background: genre ? `linear-gradient(135deg, ${T.gold} 0%, #a07818 100%)` : T.surface,
            border: genre ? 'none' : `1px solid ${T.border}`,
            borderRadius: 5, cursor: genre ? 'pointer' : 'default',
            color: genre ? '#1a0f00' : T.textDim,
            fontSize: 11, fontWeight: 700, letterSpacing: '0.12em',
            fontFamily: 'monospace', transition: 'all 0.2s', marginBottom: 16,
          }}>▶ TẠO PROMPT</button>

          {genre && (
            <div style={{ padding: '10px 12px', background: `${T.gold}08`, border: `1px solid ${T.goldDk}`, borderRadius: 5, marginBottom: 16 }}>
              <div style={{ fontSize: 9, color: T.goldDk, fontFamily: 'monospace', marginBottom: 4 }}>KẾT QUẢ SẼ CÓ</div>
              <div style={{ fontSize: 18, color: T.gold, fontFamily: 'monospace', fontWeight: 700 }}>{targets.length}</div>
              <div style={{ fontSize: 9, color: T.textDim, fontFamily: 'monospace' }}>hướng chuyển đổi</div>
            </div>
          )}

          {/* Guide */}
          <div style={{ padding: '10px 12px', background: T.surface, border: `1px solid ${T.border}`, borderRadius: 5, fontSize: 10, color: T.textDim, fontFamily: 'monospace', lineHeight: 1.7 }}>
            <div style={{ color: T.goldDk, marginBottom: 6, letterSpacing: '0.1em' }}>WORKFLOW</div>
            {['Chọn thể loại + tempo bài gốc', 'Chọn giọng input → output', 'Generate → xem hướng', 'Expand → Copy vào Suno', "Paste lyric với tags [Verse] [Chorus]", 'Set Advanced theo từng card'].map((s, i) => (
              <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 2 }}>
                <span style={{ color: T.goldDk }}>{i + 1}.</span><span>{s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={{ flex: 1, padding: '18px 22px', overflowY: 'auto' }}>
          {!generated ? (
            <div style={{ height: '100%', minHeight: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <div style={{ fontSize: 56, opacity: 0.08 }}>♪</div>
              <div style={{ fontSize: 12, color: T.textDim, fontFamily: 'monospace', textAlign: 'center', lineHeight: 2 }}>
                Chọn thể loại + tempo + giọng<br />
                rồi bấm <span style={{ color: T.gold }}>Tạo Prompt</span><br />
                <span style={{ fontSize: 10 }}>Mỗi hướng = 1 track AI phái sinh cho catalog 200M VND</span>
              </div>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 9, color: T.goldDk, fontFamily: 'monospace', letterSpacing: '0.15em', marginBottom: 3 }}>
                  {targets.length} HƯỚNG CHUYỂN ĐỔI — NovaLAB AI Engine
                </div>
                <div style={{ fontSize: 12, color: T.textMid, fontFamily: 'monospace' }}>
                  {GENRES.find(g => g.v === genre)?.l} · {tempo} BPM → <span style={{ color: T.sand }}>{VOCALS.find(v => v.v === outputV)?.l}</span>
                  {inputV !== outputV && <span style={{ color: T.goldDk }}> (convert từ {VOCALS.find(v => v.v === inputV)?.l})</span>}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {targets.map(t => <Card key={t.id} t={t} baseTempo={tempo} inputV={inputV} outputV={outputV} />)}
              </div>
              <div style={{ marginTop: 18, padding: '12px 16px', background: T.surface, border: `1px solid ${T.border}`, borderRadius: 6, fontSize: 10, color: T.textDim, fontFamily: 'monospace', lineHeight: 1.8 }}>
                <div style={{ color: T.goldDk, marginBottom: 5, letterSpacing: '0.1em' }}>SUNO WORKFLOW — NovaLAB Standard</div>
                1. Copy prompt → paste vào <span style={{ color: T.sand }}>Style of Music</span><br />
                2. Upload audio (vocal demo / beat / master) vào <span style={{ color: T.sand }}>Audio Input</span><br />
                3. Nhập lyric vào <span style={{ color: T.sand }}>Lyrics</span> với tags [Verse], [Chorus], [Bridge], [Rap Verse]<br />
                4. Set Advanced theo khuyến nghị trong từng card<br />
                5. Generate 2–3 versions → chọn tốt nhất → refine → submit catalog
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
