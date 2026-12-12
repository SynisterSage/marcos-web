import { useCallback, useEffect, useRef, useState } from 'react'
import { aboutContent, artworks, artworkUrl, imageUrl, loadSanityContent, sanityProjectsLoaded, slugFor, type Artwork } from './artworks'
import imageDimensions from './image-dimensions.json'
import './App.css'

const name = 'Marcos A. DeJesus'
const filters = ['All', 'Painting', 'Drawing', 'Collage', 'Ceramics'] as const

type Filter = typeof filters[number]

function ArtImage({ art, className = '', eager = false, sizes = '(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 60vw' }: { art: Artwork; className?: string; eager?: boolean; sizes?: string }) {
  const dimensions = imageDimensions[art.file as keyof typeof imageDimensions]
  const width = art.width || dimensions?.width
  const height = art.height || dimensions?.height
  return <img className={className} src={imageUrl(art, 960)} srcSet={`${imageUrl(art, 480)} 480w, ${imageUrl(art, 960)} 960w, ${imageUrl(art, 1600)} 1600w`} sizes={sizes} width={width} height={height} alt={art.description} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
}

function Header({ section = '', menuArtworks = [], menuCategories = false }: { section?: string; menuArtworks?: Artwork[]; menuCategories?: boolean }) {
  const [open, setOpen] = useState(false)
  const [showWorkCategories, setShowWorkCategories] = useState(false)
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="wordmark" href="/" aria-label={name}><span className="wordmark-full">{name}</span><span className="wordmark-short" aria-hidden="true">M.A.D.</span></a>
      {section ? menuArtworks.length || menuCategories ? <button className="header-section" type="button" aria-label={`Open ${section} navigation`} onClick={() => { setOpen(true); setShowWorkCategories(true) }}><span className="header-section-label">{section}</span><i aria-hidden="true"/></button> : <span className="header-section"><span className="header-section-label">{section}</span></span> : null}
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => { if (open && showWorkCategories) { setShowWorkCategories(false) } else { setOpen(!open); setShowWorkCategories(false) } }}>
        <span>{open && showWorkCategories ? 'Back' : 'Menu'}</span>{open && showWorkCategories ? <span className="menu-back-icon" aria-hidden="true">←</span> : <span className={`menu-icon ${open ? 'is-open' : ''}`} aria-hidden="true"><i/><i/></span>}
      </button>
    </header>
    {open && <button className="menu-dismiss" type="button" onClick={() => setOpen(false)} aria-label="Close menu"/>}
    <nav id="site-menu" className={`menu-panel${open ? ' is-open' : ''}`} aria-label="Main navigation" aria-hidden={!open}>
      <div key={showWorkCategories ? 'nested' : 'main'} className="menu-view">{showWorkCategories ? <><a tabIndex={open ? 0 : -1} href="/work/">All</a>{filters.filter(item => item !== 'All').map(item => <a key={item} tabIndex={open ? 0 : -1} href={`/work/${item.toLowerCase()}/`}>{item}</a>)}</> : <><button className="menu-row" type="button" aria-expanded={showWorkCategories} onClick={() => setShowWorkCategories(true)}>Work</button><a tabIndex={open ? 0 : -1} href="/about/">About</a><a tabIndex={open ? 0 : -1} href="/contact/">Contact</a></>}</div>
    </nav>
  </>
}

function Footer() {
  return <footer className="site-footer"><div className="footer-credit"><span>© 2026 {name}</span><a className="site-credit" href="https://lexferguson.work" target="_blank" rel="noopener noreferrer">Site by Lex</a></div><a className="footer-contact" href="/contact/">Contact</a></footer>
}

function WorkCard({ art }: { art: Artwork }) {
  return <a className="work-card" href={artworkUrl(art)}>
    <div className="work-card-image"><ArtImage art={art}/></div>
    <div className="work-card-caption"><span>{art.title}</span><span>{art.medium}{art.year ? `, ${art.year}` : ''}</span></div>
  </a>
}

function Home() {
  const featured = artworks.filter(art => art.featured).slice(0, 6)
  return <>
    <main id="main">
      <section className="hero-clean" aria-labelledby="hero-title"><h1 id="hero-title">{name}</h1><a className="text-link" href="#selected-work">View selected work</a></section>
      <section id="selected-work" className="home-work" aria-labelledby="home-work-title"><div className="section-head"><h2 id="home-work-title">Selected work</h2><a className="text-link" href="/work/">View all work</a></div><div className="featured-grid">{(sanityProjectsLoaded ? featured : artworks.slice(1, 7)).map(art => <WorkCard key={art.file} art={art}/>)}</div></section>
      <section className="home-about"><h2>About</h2><div><p>{aboutContent?.intro || 'I make paintings, drawings, and collages by hand.'}</p><a className="text-link" href="/about/">Read more</a></div></section>
    </main>
  </>
}

function Entrance({ onFinish }: { onFinish: () => void }) {
  const [leaving, setLeaving] = useState(false)
  const entering = useRef(false)
  const touchStart = useRef(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const enter = useCallback(() => {
    if (entering.current) return
    entering.current = true
    try { sessionStorage.setItem('marcos-portfolio-entered', '1') } catch { /* Storage can be disabled. */ }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) onFinish()
    else setLeaving(true)
  }, [onFinish])

  useEffect(() => {
    if (document.documentElement.classList.contains('portfolio-entered')) return
    document.body.classList.add('entry-active')
    const video = videoRef.current
    if (video) {
      video.muted = true
      const mobile = window.matchMedia('(max-width: 650px)').matches
      video.src = mobile ? '/splash-vid-mobile.mp4' : '/splash-vid.mp4'
      video.poster = mobile ? '/splash-poster-mobile.jpg' : '/splash-poster.webp'
      void video.play().catch(() => { /* The poster remains visible if autoplay is blocked. */ })
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', ' '].includes(event.key)) { event.preventDefault(); enter() }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => { document.body.classList.remove('entry-active'); window.removeEventListener('keydown', onKeyDown) }
  }, [enter])

  return <div className={`entry-screen${leaving ? ' is-leaving' : ''}`} onWheel={event => { if (event.deltaY > 0) enter() }} onTouchStart={event => { touchStart.current = event.touches[0].clientY }} onTouchEnd={event => { if (touchStart.current - event.changedTouches[0].clientY > 25) enter() }} onTransitionEnd={event => { if (leaving && event.target === event.currentTarget && event.propertyName === 'transform') onFinish() }}>
    <video ref={videoRef} className="entry-art" autoPlay muted playsInline loop preload="none" poster="/splash-poster.webp" aria-hidden="true"/>
    <div className="entry-content"><div className="entry-title">{name}</div><button type="button" onClick={enter}>Enter portfolio <span aria-hidden="true">→</span></button></div>
  </div>
}

function Work({ filter = 'All' }: { filter?: Filter }) {
  const list = filter === 'All' ? artworks : artworks.filter(art => art.medium === filter)
  return <main id="main" className="page-work"><div className="page-heading"><h1>Work</h1><p>Painting, drawing, collage, and ceramics.</p></div><nav className="filter-nav" aria-label="Filter work">{filters.map(item => <a key={item} href={item === 'All' ? '/work/' : `/work/${item.toLowerCase()}/`} aria-current={filter === item ? 'page' : undefined}>{item}</a>)}</nav>{list.length ? <div className="work-grid">{list.map(art => <WorkCard key={art.file} art={art}/>)}</div> : <div className="empty-work"><p>New work will appear here when it is photographed.</p></div>}</main>
}

function Detail({ art }: { art: Artwork }) {
  const index = artworks.indexOf(art)
  const previous = artworks[(index - 1 + artworks.length) % artworks.length]
  const next = artworks[(index + 1) % artworks.length]
  return <main id="main" className="detail-page"><h1 className="detail-title">{art.title}</h1><div className="detail-image"><a className="detail-arrow detail-previous" href={artworkUrl(previous)} aria-label={`Previous artwork: ${previous.title}`}>‹</a><ArtImage art={art} eager sizes="100vw"/><a className="detail-arrow detail-next" href={artworkUrl(next)} aria-label={`Next artwork: ${next.title}`}>›</a></div><dl className="detail-meta">{(art.materials || art.medium) && <div><dt>Medium</dt><dd>{art.materials || art.medium}</dd></div>}{art.dimensions && <div><dt>Dimensions</dt><dd>{art.dimensions}</dd></div>}{art.year && <div><dt>Year</dt><dd>{art.year}</dd></div>}</dl></main>
}

function About() {
  const inkDrawing = artworks.find(art => art.file === 'Fav Ink1.jpg') || artworks.find(art => art.slug === 'fav-ink1') || artworks[1]
  return <main id="main" className="text-page">
    <h1 className="visually-hidden">About Marcos A. DeJesus</h1>
    <div className="about-layout"><figure className="about-art">{aboutContent?.imageUrl ? <img src={aboutContent.imageUrl} alt="" loading="eager"/> : inkDrawing ? <ArtImage art={inkDrawing} eager/> : null}{!aboutContent?.imageUrl && inkDrawing && <figcaption>{inkDrawing.title}, drawing</figcaption>}</figure><div className="about-copy"><p>{aboutContent?.intro || 'I’m Marcos A. DeJesus, a fine arts student at Monmouth University.'}</p>{aboutContent?.practice?.length ? <PortableText blocks={aboutContent.practice}/> : <p>My work spans painting, drawing, collage, and ceramics.</p>}<a className="text-link" href="/work/">View the work</a></div></div>
    <section className="about-activity" aria-labelledby="about-activity-title">
      <h2 id="about-activity-title">A little about my practice</h2>
      <div className="about-activity-copy">{aboutContent?.experience?.length ? <PortableText blocks={aboutContent.experience}/> : <>
        <p>I’m drawn to making things by hand and seeing where an image or material can lead. At Monmouth, that curiosity has taken me from painting and drawing into collaborative projects, including a study of <a href="https://www.monmouth.edu/uci/2025/04/28/sculptures-of-natural-reef-shapes-to-be-tested-for-oyster-recruitment/" target="_blank" rel="noopener noreferrer">reef-inspired sculptures</a> created with the Art and Design department and Urban Coast Institute.</p>
        <p>Sharing the work with people matters to me. I’ve shown work in <a href="https://review.monmouth.edu/vol-68/" target="_blank" rel="noopener noreferrer">The Monmouth Review</a> and <a href="https://review.monmouth.edu/vol-69/" target="_blank" rel="noopener noreferrer">its 2026 issue</a>, and was selected for <a href="https://artstoheartsproject.com/ath-new-release-big-book-of-painters-2026/" target="_blank" rel="noopener noreferrer">The Big Book of Painters 2026</a>. I’m grateful to have received Monmouth University’s <a href="https://www.monmouth.edu/commencement/scholarship-recipients/" target="_blank" rel="noopener noreferrer">Nicholas Aristovulos Memorial Scholarship</a>. I also bring my work to community events, including <a href="https://snug-harbor.org/event/holiday-hop-2026/" target="_blank" rel="noopener noreferrer">Holiday Hop</a>, <a href="https://culturearoundthecorner.org/saturday-october-3-2026/" target="_blank" rel="noopener noreferrer">Culture Around the Corner</a>, and <a href="https://rahwayishappening.com/artsfest" target="_blank" rel="noopener noreferrer">Rahway ArtsFest</a>.</p>
      </>}</div>
    </section>
  </main>
}

function PortableText({ blocks }: { blocks: unknown[] }) {
  return <>{blocks.map((item, index) => {
    if (!item || typeof item !== 'object') return null
    const block = item as { _type?: string; children?: Array<{ text?: string; marks?: string[] }>; markDefs?: Array<{ _key?: string; href?: string }> }
    if (block._type !== 'block' || !block.children) return null
    return <p key={index}>{block.children.map((span, childIndex) => {
      const linkMark = span.marks?.map(mark => block.markDefs?.find(def => def._key === mark)).find(Boolean)
      return linkMark?.href ? <a key={childIndex} href={linkMark.href}>{span.text}</a> : <span key={childIndex}>{span.text}</span>
    })}</p>
  })}</>
}

function Contact() {
  return <main id="main" className="text-page contact-page"><h1 className="visually-hidden">Contact Marcos A. DeJesus</h1><div className="contact-layout"><p>For inquiries about my work:</p><a className="contact-email" href="mailto:magicmarcos18@gmail.com">magicmarcos18@gmail.com</a><a className="text-link" href="https://www.instagram.com/magicmarcos.art/" target="_blank" rel="noopener noreferrer">Instagram @magicmarcos.art</a></div></main>
}

export function App({ path = '/' }: { path?: string }) {
  const normalized = path.replace(/\/+$/, '') || '/'
  const [showEntrance, setShowEntrance] = useState(true)
  const [, setContentLoaded] = useState(false)
  useEffect(() => {
    void loadSanityContent().finally(() => {
      document.documentElement.classList.remove('sanity-loading')
      setContentLoaded(true)
    })
  }, [])
  useEffect(() => {
    if (normalized !== '/') {
      try { sessionStorage.setItem('marcos-portfolio-entered', '1') } catch { /* Storage can be disabled. */ }
      document.documentElement.classList.add('portfolio-entered')
    }
    if (!document.documentElement.classList.contains('portfolio-entered')) return
    const frame = requestAnimationFrame(() => setShowEntrance(false))
    return () => cancelAnimationFrame(frame)
  }, [normalized])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.remove('scroll-reveal-pending')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
    const targets = document.querySelectorAll('#main .work-card, #main .home-about')
    targets.forEach(target => {
      if (target.getBoundingClientRect().top < window.innerHeight) return
      target.classList.add('scroll-reveal', 'scroll-reveal-pending')
      observer.observe(target)
    })
    return () => { observer.disconnect(); targets.forEach(target => target.classList.remove('scroll-reveal', 'scroll-reveal-pending')) }
  }, [normalized])
  let page
  if (normalized === '/') page = <Home/>
  else if (normalized === '/work') page = <Work/>
  else if (normalized === '/about') page = <About/>
  else if (normalized === '/contact') page = <Contact/>
  else if (normalized.startsWith('/work/')) {
    const segment = normalized.split('/')[2]
    const filter = filters.find(f => f.toLowerCase() === segment)
    const art = artworks.find(item => slugFor(item) === segment)
    page = filter ? <Work filter={filter}/> : art ? <Detail art={art}/> : <main id="main" className="text-page"><h1>Page not found</h1><a href="/work/">View work</a></main>
  } else page = <main id="main" className="text-page"><h1>Page not found</h1><a href="/">Home</a></main>
  const currentArtwork = normalized.startsWith('/work/') ? artworks.find(item => slugFor(item) === normalized.split('/')[2]) : undefined
  const workSegment = normalized.split('/')[2]
  const activeFilter = filters.find(filter => filter.toLowerCase() === workSegment)
  const section = currentArtwork?.title ?? (activeFilter && activeFilter !== 'All' ? activeFilter : normalized.startsWith('/work/') ? 'Work' : normalized === '/about' ? 'About' : normalized === '/contact' ? 'Contact' : '')
  const workPage = normalized === '/work' || normalized.startsWith('/work/')
  const sectionArtworks = !workPage ? [] : currentArtwork ? artworks.filter(art => art.medium === currentArtwork.medium) : activeFilter && activeFilter !== 'All' ? artworks.filter(art => art.medium === activeFilter) : artworks
  return <><Header section={section} menuArtworks={sectionArtworks} menuCategories={Boolean(workPage || currentArtwork)}/><div key={normalized} className="page-transition">{page}{currentArtwork || normalized === '/contact' ? null : <Footer/>}</div>{normalized === '/' && showEntrance && <Entrance onFinish={() => { document.documentElement.classList.add('portfolio-entered'); setShowEntrance(false) }}/>}</>
}

export default App
