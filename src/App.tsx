import { Mail, AtSign, Globe } from 'lucide-react'

const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P'

const VIDEOS = {
  hero:  `${CF}/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4`,
  about: `${CF}/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4`,
  nft1:  `${CF}/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4`,
  nft2:  `${CF}/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4`,
  nft3:  `${CF}/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4`,
  cta:   `${CF}/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4`,
}

const ICONS = [Mail, AtSign, Globe]

const NFT_CARDS = [
  { src: VIDEOS.nft1, score: '8.7/10' },
  { src: VIDEOS.nft2, score: '9/10'   },
  { src: VIDEOS.nft3, score: '8.2/10' },
]

const NAV_LINKS = ['Homepage', 'Gallery', 'Buy NFT', 'FAQ', 'Contact']

/* Vertical glass pill of 3 social icons */
function SocialVertical() {
  return (
    <div
      className="liquid-glass flex flex-col overflow-hidden"
      style={{ borderRadius: 'clamp(0.5rem, 1.5vw, 1.25rem)' }}
    >
      {ICONS.map((Icon, i) => (
        <button
          key={i}
          className={`flex items-center justify-center cursor-pointer transition-colors hover:bg-white/10
            ${i < ICONS.length - 1 ? 'border-b border-white/10' : ''}`}
          style={{
            width: 'clamp(3.5rem, 14vw, 16.77rem)',
            height: 'clamp(3.5rem, 12vw, 6rem)',
            background: 'transparent',
            border: 'none',
          }}
        >
          <Icon size={20} color="#EFF4FF" />
        </button>
      ))}
    </div>
  )
}

/* Square glass button 56×56 */
function SocialSquare({ icon: Icon }: { icon: typeof Mail }) {
  return (
    <button
      className="liquid-glass flex items-center justify-center cursor-pointer transition-colors hover:bg-white/10"
      style={{ width: 56, height: 56, borderRadius: '1rem', background: 'transparent', border: 'none' }}
    >
      <Icon size={20} color="#EFF4FF" />
    </button>
  )
}

export default function App() {
  return (
    <div style={{ backgroundColor: '#010828', color: '#EFF4FF', overflowX: 'hidden' }}>

      {/* ── Global texture overlay ── */}
      <div
        style={{
          position: 'fixed', inset: 0, zIndex: 50, pointerEvents: 'none',
          backgroundImage: 'url(/texture.png)', backgroundSize: 'cover',
          mixBlendMode: 'lighten', opacity: 0.6,
        }}
      />

      {/* ══════════════════════════════════════════
          §1 HERO — full viewport, video bg
      ══════════════════════════════════════════ */}
      <section style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden', borderRadius: '0 0 32px 32px' }}>
        <video src={VIDEOS.hero} autoPlay loop muted playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(1,8,40,0.25)' }} />

        <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', maxWidth: 1831, margin: '0 auto', padding: '0 clamp(1rem,4vw,4rem)', display: 'flex', flexDirection: 'column' }}>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 'clamp(1.5rem,4vw,2rem)' }}>

            <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 16, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#EFF4FF' }}>
              Orbis.Nft
            </span>

            <nav className="liquid-glass hidden lg:flex items-center" style={{ borderRadius: 28, padding: '24px 52px', gap: 32 }}>
              {NAV_LINKS.map(item => (
                <a key={item} href="#"
                  style={{ fontFamily: 'Anton, sans-serif', fontSize: 13, textTransform: 'uppercase', color: '#EFF4FF', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#6FFF00')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#EFF4FF')}
                >{item}</a>
              ))}
            </nav>

            {/* Desktop stacked social */}
            <div className="hidden lg:flex flex-col gap-3">
              {ICONS.map((Icon, i) => <SocialSquare key={i} icon={Icon} />)}
            </div>
          </div>

          {/* Body */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="lg:ml-32" style={{ position: 'relative', maxWidth: 780 }}>
              <h1 style={{ fontFamily: 'Anton, sans-serif', fontSize: 'clamp(40px,7vw,90px)', textTransform: 'uppercase', color: '#EFF4FF', lineHeight: 1.05, margin: 0 }}>
                Beyond earth<br />
                and ( its )<br />
                familiar boundaries
              </h1>
              <span style={{ position: 'absolute', right: 'clamp(-1rem,-3vw,0)', top: '50%', transform: 'translateY(-50%) rotate(-1deg)', fontFamily: 'Condiment, cursive', fontSize: 'clamp(24px,4vw,48px)', color: '#6FFF00', mixBlendMode: 'exclusion', opacity: 0.9, pointerEvents: 'none', whiteSpace: 'nowrap' }}>
                Nft collection
              </span>
            </div>

            {/* Mobile social row */}
            <div className="flex gap-3 mt-8 lg:hidden">
              {ICONS.map((Icon, i) => <SocialSquare key={i} icon={Icon} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          §2 ABOUT — full viewport, video bg
      ══════════════════════════════════════════ */}
      <section style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden' }}>
        <video src={VIDEOS.about} autoPlay loop muted playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(1,8,40,0.3)' }} />

        <div style={{ position: 'relative', zIndex: 10, maxWidth: 1831, margin: '0 auto', padding: 'clamp(4rem,8vw,6rem) clamp(1rem,4vw,4rem)', display: 'flex', flexDirection: 'column', gap: 'clamp(3rem,8vw,6rem)' }}>

          {/* Top row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2.5rem' }}>
            <div style={{ position: 'relative' }}>
              <h2 style={{ fontFamily: 'Anton, sans-serif', fontSize: 'clamp(32px,5vw,60px)', textTransform: 'uppercase', color: '#EFF4FF', lineHeight: 1, margin: 0 }}>
                Hello!<br />I'm orbis
              </h2>
              <span style={{ position: 'absolute', bottom: '-1rem', right: 0, fontFamily: 'Condiment, cursive', fontSize: 'clamp(36px,5vw,68px)', color: '#6FFF00', mixBlendMode: 'exclusion', transform: 'rotate(-2deg)', pointerEvents: 'none' }}>
                Orbis
              </span>
            </div>
            <p style={{ fontFamily: 'ui-monospace,SFMono-Regular,Menlo,monospace', fontSize: 'clamp(14px,1.2vw,16px)', textTransform: 'uppercase', color: '#EFF4FF', maxWidth: 266, lineHeight: 1.6, margin: 0 }}>
              A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
            </p>
          </div>

          {/* Bottom decorative row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '2rem' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[0, 1].map(i => (
                <p key={i} className="lg:!text-[#EFF4FF] lg:!opacity-10" style={{ fontFamily: 'ui-monospace,SFMono-Regular,Menlo,monospace', textTransform: 'uppercase', fontSize: '0.875rem', color: '#010828', margin: 0 }}>
                  A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
                </p>
              ))}
            </div>
            <div className="hidden lg:flex flex-col gap-6 flex-1">
              {[0, 1].map(i => (
                <p key={i} style={{ fontFamily: 'ui-monospace,SFMono-Regular,Menlo,monospace', textTransform: 'uppercase', fontSize: '0.875rem', color: '#EFF4FF', opacity: 0.1, margin: 0 }}>
                  A digital object fixed beyond time and place. An exploration of distance, form, and silence in space
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          §3 NFT COLLECTION GRID — solid #010828
      ══════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#010828', padding: 'clamp(4rem,8vw,6rem) 0' }}>
        <div style={{ maxWidth: 1831, margin: '0 auto', padding: '0 clamp(1rem,4vw,4rem)' }}>

          {/* Header */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '2rem', marginBottom: '3rem' }}>
            <div>
              <div style={{ fontFamily: 'Anton, sans-serif', fontSize: 'clamp(32px,5vw,60px)', textTransform: 'uppercase', color: '#EFF4FF', lineHeight: 1 }}>
                Collection of
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginLeft: 'clamp(3rem,6vw,8rem)' }}>
                <span style={{ fontFamily: 'Condiment, cursive', fontSize: 'clamp(32px,5vw,60px)', color: '#6FFF00' }}>Space</span>
                <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 'clamp(32px,5vw,60px)', textTransform: 'uppercase', color: '#EFF4FF', lineHeight: 1 }}>objects</span>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
                <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 'clamp(32px,5vw,60px)', textTransform: 'uppercase', color: '#EFF4FF' }}>SEE</span>
                <div>
                  <div style={{ fontFamily: 'Anton, sans-serif', fontSize: 'clamp(20px,3vw,36px)', textTransform: 'uppercase', color: '#EFF4FF', lineHeight: 1.1 }}>ALL</div>
                  <div style={{ fontFamily: 'Anton, sans-serif', fontSize: 'clamp(20px,3vw,36px)', textTransform: 'uppercase', color: '#EFF4FF', lineHeight: 1.1 }}>CREATORS</div>
                </div>
              </div>
              <div style={{ width: '100%', height: 'clamp(6px,1vw,10px)', backgroundColor: '#6FFF00', marginTop: '0.5rem', borderRadius: 2 }} />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 24 }}>
            {NFT_CARDS.map((card, i) => (
              <div key={i} className="liquid-glass transition-colors hover:bg-white/10" style={{ borderRadius: 32, padding: 18 }}>

                {/* Square video */}
                <div style={{ position: 'relative', width: '100%', paddingBottom: '100%', borderRadius: 24, overflow: 'hidden' }}>
                  <video src={card.src} autoPlay loop muted playsInline
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                {/* Rarity bar */}
                <div className="liquid-glass" style={{ borderRadius: 20, padding: '1rem 1.25rem', marginTop: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(239,244,255,0.7)', textTransform: 'uppercase', margin: 0 }}>Rarity Score:</p>
                    <p style={{ fontFamily: 'monospace', fontSize: 16, color: '#EFF4FF', textTransform: 'uppercase', fontWeight: 'bold', margin: 0 }}>{card.score}</p>
                  </div>
                  <button
                    style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg, #b724ff 0%, #7c3aed 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 25px rgba(167,71,253,0.5)', border: 'none', cursor: 'pointer', transition: 'transform 0.2s', flexShrink: 0 }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          §4 CTA — video at native aspect ratio
      ══════════════════════════════════════════ */}
      <section style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>

        <video src={VIDEOS.cta} autoPlay loop muted playsInline
          style={{ width: '100%', height: 'auto', display: 'block' }} />

        {/* Text overlay — right aligned */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <div style={{ position: 'relative', textAlign: 'right', paddingRight: 'clamp(5%,8%,20%)', paddingLeft: 'clamp(5%,8%,15%)' }}>

            <span style={{ position: 'absolute', top: 0, left: 0, transform: 'translateY(-110%)', fontFamily: 'Condiment, cursive', fontSize: 'clamp(17px,5vw,68px)', color: '#6FFF00', mixBlendMode: 'exclusion', pointerEvents: 'none', whiteSpace: 'nowrap' }}>
              Go beyond
            </span>

            <h2 style={{ fontFamily: 'Anton, sans-serif', fontSize: 'clamp(16px,4.5vw,60px)', textTransform: 'uppercase', color: '#EFF4FF', lineHeight: 1, margin: 0 }}>
              <span style={{ display: 'block', marginBottom: 'clamp(1rem,3vw,3rem)' }}>JOIN US.</span>
              <span style={{ display: 'block' }}>REVEAL WHAT&#39;S HIDDEN.</span>
              <span style={{ display: 'block' }}>DEFINE WHAT&#39;S NEXT.</span>
              <span style={{ display: 'block' }}>FOLLOW THE SIGNAL.</span>
            </h2>
          </div>
        </div>

        {/* Vertical social pill — bottom-left */}
        <div style={{ position: 'absolute', left: '8%', bottom: 'clamp(8%,3vw,20%)' }}>
          <SocialVertical />
        </div>
      </section>

    </div>
  )
}
