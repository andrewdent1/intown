'use client'

import { useState } from 'react'
import Link from 'next/link'

type PageState = 'idle' | 'analyzing' | 'approved' | 'rejected' | 'error'

interface Result {
  qualified: boolean
  reason: string
  views: number | null
  likes: number | null
  comments: number | null
  spotName: string | null
  neighborhood: string | null
}

function formatViews(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}k`
  return String(n)
}

function detectPlatform(url: string): 'instagram' | 'tiktok' | null {
  if (url.includes('instagram.com')) return 'instagram'
  if (url.includes('tiktok.com')) return 'tiktok'
  return null
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
      <path d="M12 7a5 5 0 100 10A5 5 0 0012 7zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.2 6a1.2 1.2 0 100 2.4A1.2 1.2 0 0017.2 6z" fill="white" />
      <defs>
        <linearGradient id="ig-grad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F58529" />
          <stop offset="0.5" stopColor="#DD2A7B" />
          <stop offset="1" stopColor="#8134AF" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="6" fill="#111111" />
      <path d="M16 8.5a4.5 4.5 0 01-4.5-4.5H9v10.5a2 2 0 11-2-2v-2a4 4 0 104 4V9a6.5 6.5 0 003.5 1V8.5H16z" fill="white" />
    </svg>
  )
}

export default function AddSpotPage() {
  const [url, setUrl] = useState('')
  const [state, setState] = useState<PageState>('idle')
  const [result, setResult] = useState<Result | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const platform = detectPlatform(url)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!url.trim() || state === 'analyzing') return

    setState('analyzing')
    setResult(null)
    setErrorMsg('')

    try {
      const res = await fetch('/api/qualify-spot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      })
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Something went wrong')

      setResult(data)
      setState(data.qualified ? 'approved' : 'rejected')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong')
      setState('error')
    }
  }

  function reset() {
    setUrl('')
    setState('idle')
    setResult(null)
    setErrorMsg('')
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#111111',
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Nav */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 20px',
          borderBottom: '1px solid rgba(245,199,0,0.15)',
        }}
      >
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            textDecoration: 'none',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 1C6.69 1 4 3.69 4 7c0 4.5 6 12 6 12s6-7.5 6-12c0-3.31-2.69-6-6-6z" fill="#F5C700" />
            <circle cx="10" cy="7" r="2.5" fill="#111111" />
          </svg>
          <span style={{ fontSize: 18, fontWeight: 500, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
            intown
          </span>
        </Link>

        <Link
          href="/"
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: '#888888',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2L4 7l5 5" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to map
        </Link>
      </nav>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
        }}
      >
        <div style={{ width: '100%', maxWidth: 480 }}>

          {/* ── IDLE / FORM ── */}
          {(state === 'idle' || state === 'error') && (
            <>
              <div style={{ marginBottom: 36 }}>
                <h1 style={{ fontSize: 28, fontWeight: 600, color: '#FFFFFF', marginBottom: 10 }}>
                  Add a spot
                </h1>
                <p style={{ fontSize: 15, color: '#888888', lineHeight: 1.6 }}>
                  Paste an Instagram or TikTok link. We&apos;ll check if it&apos;s gone viral — spots need at least 500k views to make the map.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* URL input */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    background: 'rgba(255,255,255,0.05)',
                    border: `1px solid ${platform ? 'rgba(245,199,0,0.4)' : 'rgba(255,255,255,0.12)'}`,
                    borderRadius: 14,
                    padding: '14px 16px',
                    marginBottom: 14,
                    transition: 'border-color 0.2s',
                  }}
                >
                  <div style={{ flexShrink: 0, width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {platform === 'instagram' ? <InstagramIcon /> :
                     platform === 'tiktok' ? <TikTokIcon /> : (
                       <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                         <path d="M9 1L9 17M1 9H17" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
                       </svg>
                     )}
                  </div>
                  <input
                    type="url"
                    value={url}
                    onChange={e => setUrl(e.target.value)}
                    placeholder="instagram.com/reel/… or tiktok.com/…"
                    autoFocus
                    style={{
                      flex: 1,
                      background: 'none',
                      border: 'none',
                      outline: 'none',
                      fontSize: 14,
                      color: '#FFFFFF',
                      fontFamily: 'Inter, sans-serif',
                      caretColor: '#F5C700',
                    }}
                  />
                </div>

                {state === 'error' && (
                  <p style={{ fontSize: 13, color: '#FF6B6B', marginBottom: 14 }}>{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={!url.trim()}
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: 12,
                    border: 'none',
                    background: url.trim() ? '#F5C700' : 'rgba(255,255,255,0.08)',
                    color: url.trim() ? '#111111' : 'rgba(255,255,255,0.3)',
                    fontSize: 15,
                    fontWeight: 600,
                    fontFamily: 'Inter, sans-serif',
                    cursor: url.trim() ? 'pointer' : 'not-allowed',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                >
                  Check virality
                </button>
              </form>

              {/* Requirements note */}
              <div
                style={{
                  marginTop: 28,
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12,
                }}
              >
                <p style={{ fontSize: 11, fontWeight: 600, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>
                  Requirements
                </p>
                {['500,000+ views on the post', 'Features a specific NYC location', 'Instagram or TikTok link'].map(req => (
                  <div key={req} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="6" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2" />
                      <path d="M4 7.5L6 9.5L10 5" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>{req}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ── ANALYZING ── */}
          {state === 'analyzing' && (
            <div style={{ textAlign: 'center', animation: 'fadeIn 0.3s ease' }}>
              <style>{`
                @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes spin { to { transform: rotate(360deg); } }
                @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
              `}</style>

              {/* Spinner */}
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  border: '3px solid rgba(245,199,0,0.15)',
                  borderTopColor: '#F5C700',
                  animation: 'spin 0.9s linear infinite',
                  margin: '0 auto 28px',
                }}
              />

              <h2 style={{ fontSize: 22, fontWeight: 600, color: '#FFFFFF', marginBottom: 10 }}>
                Checking virality
              </h2>
              <p style={{ fontSize: 14, color: '#888888', lineHeight: 1.6, animation: 'pulse 2s ease-in-out infinite' }}>
                Our agent is scanning the post for view count and location data…
              </p>

              <div
                style={{
                  marginTop: 32,
                  padding: '14px 16px',
                  background: 'rgba(245,199,0,0.06)',
                  border: '1px solid rgba(245,199,0,0.15)',
                  borderRadius: 12,
                  fontSize: 13,
                  color: '#888',
                  textAlign: 'left',
                }}
              >
                <span style={{ color: '#F5C700' }}>↳</span> Minimum threshold: 500,000 views
              </div>
            </div>
          )}

          {/* ── APPROVED ── */}
          {state === 'approved' && result && (
            <div style={{ animation: 'fadeIn 0.4s ease' }}>
              <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>

              {/* Badge */}
              <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    background: 'rgba(245,199,0,0.12)',
                    border: '2px solid #F5C700',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M5 14.5L11 20.5L23 9" stroke="#F5C700" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h2 style={{ fontSize: 24, fontWeight: 600, color: '#F5C700', marginBottom: 8 }}>Spot approved</h2>
                <p style={{ fontSize: 14, color: '#888888' }}>{result.reason}</p>
              </div>

              {/* Spot card */}
              <div
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(245,199,0,0.2)',
                  borderRadius: 16,
                  overflow: 'hidden',
                  marginBottom: 20,
                }}
              >
                <div style={{ height: 3, background: '#F5C700' }} />
                <div style={{ padding: '16px 18px' }}>
                  {result.spotName && (
                    <h3 style={{ fontSize: 17, fontWeight: 600, color: '#FFFFFF', marginBottom: 4 }}>
                      {result.spotName}
                    </h3>
                  )}
                  {result.neighborhood && (
                    <p style={{ fontSize: 13, color: '#888888', marginBottom: 14 }}>📍 {result.neighborhood}</p>
                  )}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {result.views !== null && (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(245,199,0,0.1)', border: '1px solid rgba(245,199,0,0.25)', borderRadius: 20, padding: '5px 12px' }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: '#F5C700' }}>{formatViews(result.views)}</span>
                        <span style={{ fontSize: 12, color: 'rgba(245,199,0,0.7)' }}>views</span>
                      </div>
                    )}
                    {result.likes !== null && (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(245,199,0,0.1)', border: '1px solid rgba(245,199,0,0.25)', borderRadius: 20, padding: '5px 12px' }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: '#F5C700' }}>{formatViews(result.likes)}</span>
                        <span style={{ fontSize: 12, color: 'rgba(245,199,0,0.7)' }}>likes</span>
                      </div>
                    )}
                    {result.comments !== null && (
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(245,199,0,0.1)', border: '1px solid rgba(245,199,0,0.25)', borderRadius: 20, padding: '5px 12px' }}>
                        <span style={{ fontSize: 13, fontWeight: 600, color: '#F5C700' }}>{formatViews(result.comments)}</span>
                        <span style={{ fontSize: 12, color: 'rgba(245,199,0,0.7)' }}>comments</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <Link
                href="/"
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '14px',
                  borderRadius: 12,
                  background: '#F5C700',
                  color: '#111111',
                  fontSize: 15,
                  fontWeight: 600,
                  fontFamily: 'Inter, sans-serif',
                  textAlign: 'center',
                  textDecoration: 'none',
                }}
              >
                View on the map
              </Link>

              <button
                onClick={reset}
                style={{
                  display: 'block',
                  width: '100%',
                  marginTop: 12,
                  padding: '13px',
                  borderRadius: 12,
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'none',
                  color: '#888888',
                  fontSize: 14,
                  fontFamily: 'Inter, sans-serif',
                  cursor: 'pointer',
                }}
              >
                Add another spot
              </button>
            </div>
          )}

          {/* ── REJECTED ── */}
          {state === 'rejected' && result && (
            <div style={{ animation: 'fadeIn 0.4s ease' }}>
              <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>

              <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.05)',
                    border: '2px solid rgba(255,255,255,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M6 6l12 12M18 6L6 18" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <h2 style={{ fontSize: 24, fontWeight: 600, color: '#FFFFFF', marginBottom: 8 }}>Doesn&apos;t qualify</h2>
                <p style={{ fontSize: 14, color: '#888888', lineHeight: 1.6 }}>{result.reason}</p>
              </div>

              <div
                style={{
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  marginBottom: 20,
                }}
              >
                <p style={{ fontSize: 13, color: '#888888', lineHeight: 1.6 }}>
                  Posts need at least <span style={{ color: '#FFFFFF', fontWeight: 500 }}>500,000 views</span> and must feature a specific NYC location to appear on the map.
                </p>
              </div>

              <button
                onClick={reset}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '14px',
                  borderRadius: 12,
                  border: 'none',
                  background: '#F5C700',
                  color: '#111111',
                  fontSize: 15,
                  fontWeight: 600,
                  fontFamily: 'Inter, sans-serif',
                  cursor: 'pointer',
                }}
              >
                Try a different link
              </button>
            </div>
          )}

        </div>
      </div>
    </main>
  )
}
