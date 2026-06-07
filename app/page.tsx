'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function LandingPage() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [source, setSource] = useState('direct')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const s = params.get('source')
    if (s) setSource(s)
  }, [])

  async function handleSubmit(e: React.MouseEvent) {
    e.preventDefault()
    if (!email || status === 'loading') return
    setStatus('loading')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source }),
      })
      const data = await res.json()

      if (res.ok) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
      <main style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 24px',
      }}>

        {/* Nav */}
        <nav style={{
          width: '100%',
          maxWidth: '960px',
          padding: '32px 0',
          display: 'flex',
          alignItems: 'center',
        }}>
          <Image
              src="/logo.svg"
              alt="ALQIS"
              width={96}
              height={28}
              priority
          />
        </nav>

        {/* Hero */}
        <section style={{
          width: '100%',
          maxWidth: '640px',
          textAlign: 'center',
          padding: '80px 0 64px',
        }}>
          <p style={{
            fontSize: '12px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--teal)',
            marginBottom: '24px',
            opacity: 0.9,
          }}>
            Launching July 7, 2026
          </p>

          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 600,
            lineHeight: 1.15,
            color: 'var(--ink)',
            marginBottom: '24px',
            letterSpacing: '-0.02em',
          }}>
            We show you the reasoning,
            <br />not just the conclusion.
          </h1>

          <p style={{
            fontSize: '18px',
            lineHeight: 1.6,
            color: 'rgba(244,238,226,0.65)',
            marginBottom: '48px',
            maxWidth: '480px',
            margin: '0 auto 48px',
          }}>
            ALQIS explains why stocks move — confidence score,
            counterevidence, and what would change the read.
          </p>

          {/* Email Form */}
          <div style={{
            display: 'flex',
            gap: '12px',
            maxWidth: '440px',
            margin: '0 auto',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            {status === 'success' ? (
                <p style={{
                  color: 'var(--gain)',
                  fontSize: '16px',
                  padding: '14px 0',
                }}>
                  You're on the list. See you July 7.
                </p>
            ) : (
                <>
                  <input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSubmit(e as any)}
                      disabled={status === 'loading'}
                      style={{
                        flex: 1,
                        minWidth: '220px',
                        padding: '14px 18px',
                        background: 'var(--surface-raised)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        color: 'var(--ink)',
                        fontSize: '15px',
                        outline: 'none',
                      }}
                  />
                  <button
                      onClick={handleSubmit}
                      disabled={status === 'loading'}
                      style={{
                        padding: '14px 28px',
                        background: 'var(--teal)',
                        color: '#070F14',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '15px',
                        fontWeight: 600,
                        cursor: status === 'loading' ? 'wait' : 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                  >
                    {status === 'loading' ? 'Joining...' : 'Get Early Access'}
                  </button>
                </>
            )}
          </div>

          {status === 'error' && (
              <p style={{
                color: 'var(--loss)',
                fontSize: '14px',
                marginTop: '12px',
              }}>
                Something went wrong. Try again.
              </p>
          )}
        </section>

        {/* ALQIS Read Proof Card */}
        <section style={{
          width: '100%',
          maxWidth: '560px',
          margin: '0 auto 80px',
          background: 'var(--surface-raised)',
          border: '1px solid var(--border)',
          borderRadius: '16px',
          padding: '28px',
          textAlign: 'left',
        }}>

          {/* Card Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{
              fontSize: '16px',
              fontWeight: 700,
              color: 'var(--ink)',
            }}>$META</span>
              <span style={{
                fontSize: '13px',
                color: 'var(--loss)',
                fontWeight: 600,
              }}>−6.6%</span>
              <span style={{
                fontSize: '12px',
                color: 'rgba(244,238,226,0.4)',
              }}>June 5, 2026</span>
            </div>
            <span style={{
              fontSize: '11px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--lavender)',
              fontWeight: 600,
            }}>ALQIS Read</span>
          </div>

          <div style={{
            height: '1px',
            background: 'var(--border)',
            marginBottom: '20px',
          }} />

          {/* Primary Driver */}
          <div style={{ marginBottom: '16px' }}>
            <p style={{
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'rgba(244,238,226,0.4)',
              marginBottom: '6px',
            }}>Primary Driver</p>
            <p style={{
              fontSize: '14px',
              lineHeight: 1.6,
              color: 'var(--ink)',
            }}>
              Equity raise speculation to fund $145B AI capex —
              dilution fear priced in immediately after FT report.
            </p>
          </div>

          {/* Counterevidence */}
          <div style={{ marginBottom: '16px' }}>
            <p style={{
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'rgba(244,238,226,0.4)',
              marginBottom: '6px',
            }}>Counterevidence</p>
            <p style={{
              fontSize: '14px',
              lineHeight: 1.6,
              color: 'var(--ink)',
            }}>
              Analyst consensus unchanged. 32 Buy ratings intact.
              Average price target $820 — Wall Street thesis held.
            </p>
          </div>

          {/* What Would Change This Read */}
          <div style={{ marginBottom: '24px' }}>
            <p style={{
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'rgba(244,238,226,0.4)',
              marginBottom: '6px',
            }}>What Would Change This Read</p>
            <p style={{
              fontSize: '14px',
              lineHeight: 1.6,
              color: 'var(--ink)',
            }}>
              Confirmed raise larger than expected, or Q2 guidance
              cut at July 28 earnings.
            </p>
          </div>

          <div style={{
            height: '1px',
            background: 'var(--border)',
            marginBottom: '20px',
          }} />

          {/* Confidence Row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ display: 'flex', gap: '4px' }}>
                {['var(--teal)', 'var(--teal)', 'var(--teal)',
                  'rgba(114,199,190,0.25)'].map((color, i) => (
                    <div key={i} style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: color,
                    }} />
                ))}
              </div>
              <span style={{
                fontSize: '13px',
                color: 'var(--teal)',
                fontWeight: 600,
              }}>B — Good confidence</span>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
            <span style={{
              fontSize: '11px',
              padding: '4px 10px',
              background: 'rgba(99,207,168,0.1)',
              color: 'var(--gain)',
              borderRadius: '4px',
              border: '1px solid rgba(99,207,168,0.2)',
            }}>Supports read</span>
              <span style={{
                fontSize: '11px',
                padding: '4px 10px',
                background: 'rgba(201,135,122,0.1)',
                color: 'var(--loss)',
                borderRadius: '4px',
                border: '1px solid rgba(201,135,122,0.2)',
              }}>Challenges read</span>
            </div>
          </div>

          {/* Disclaimer */}
          <p style={{
            fontSize: '11px',
            color: 'rgba(244,238,226,0.3)',
            marginTop: '20px',
            lineHeight: 1.5,
          }}>
            ALQIS explanations are informational only and do not
            constitute investment advice.
          </p>
        </section>

        {/* Footer */}
        <footer style={{
          width: '100%',
          maxWidth: '960px',
          padding: '24px 0 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid var(--border)',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <p style={{
            fontSize: '13px',
            color: 'rgba(244,238,226,0.3)',
          }}>
            © 2026 ALQIS. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="https://twitter.com/alqisapp" target="_blank" rel="noopener noreferrer" style={{ fontSize: '13px', color: 'rgba(244,238,226,0.4)', textDecoration: 'none' }}>Twitter</a>
            <a href="https://instagram.com/alqisapp" target="_blank" rel="noopener noreferrer" style={{ fontSize: '13px', color: 'rgba(244,238,226,0.4)', textDecoration: 'none' }}>Instagram</a>
          </div>
</footer>

</main>
)
}
