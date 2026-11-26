import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)
const currentYear = new Date().getFullYear()

const services = [
  {
    number: '01', title: 'Cleaning & Janitorial', icon: 'spark',
    description: 'Routine cleaning and janitorial support for offices, commercial premises, residential properties and other eligible facilities.',
    items: ['Office and commercial cleaning', 'Janitorial staff deployment', 'Washroom and common-area upkeep', 'Floor, glass and surface cleaning', 'Scheduled cleaning and service reporting'],
  },
  {
    number: '02', title: 'Pest Control / Fumigation', icon: 'pest',
    description: 'Pest control and fumigation for homes and workplaces, planned around site assessment, the agreed scope and applicable safety requirements.',
    items: ['Site inspection and assessment', 'General pest control', 'Fumigation services', 'Scheduled treatment visits', 'Follow-up and safety-conscious planning'],
  },
  {
    number: '03', title: 'General Maintenance & Civil Work', icon: 'tools',
    description: 'Day-to-day maintenance coordination, minor repairs and small-scale civil works, subject to site assessment and any required approvals.',
    items: ['Routine maintenance visits', 'Minor repair and upkeep works', 'Plaster, tiling and masonry repairs', 'Small-scale civil works', 'Maintenance coordination'],
  },
  {
    number: '04', title: 'Mechanical, Electrical & Plumbing', icon: 'bolt',
    description: 'Mechanical, electrical and plumbing support for everyday facility needs, subject to the agreed scope and technical requirements.',
    items: ['Electrical repairs and fault finding', 'Lighting and fixture work', 'Plumbing repairs and fittings', 'Mechanical equipment support', 'Routine MEP maintenance'],
  },
]

const industries = [
  ['Corporate offices', 'Cleaning, maintenance and technical support arranged around office hours and site requirements.'],
  ['Commercial buildings', 'Coordinated facility support planned around each building’s operational needs.'],
  ['Residential properties', 'Practical cleaning, maintenance and pest control support for residential properties.'],
  ['Property managers', 'A single point of coordination for agreed services across managed properties.'],
  ['Educational institutions', 'Support for clean, orderly and well-maintained learning environments.'],
  ['Healthcare facilities', 'Facility support subject to scope, site assessment and applicable requirements.'],
  ['Warehouses & workplaces', 'Cleaning, maintenance and pest control arrangements tailored to each site.'],
]

const process = [
  'Understand your needs and site requirements.',
  'Assess the proposed scope, staffing and schedule.',
  'Submit a written proposal and quotation.',
  'Agree responsibilities, service levels and reporting.',
  'Begin after formal approval and applicable requirements are complete.',
  'Review delivery and address feedback.',
]

const commitments = [
  { quote: 'We listen first, then shape a practical service plan around the needs of each site.', label: 'Listen first' },
  { quote: 'Scope, staffing, schedules and responsibilities are agreed clearly before service begins.', label: 'Agree the details' },
  { quote: 'Open communication and regular feedback help us keep improving how we serve.', label: 'Keep improving' },
]

function Mark({ compact = false }) {
  return <a className={`brand ${compact ? 'brand--compact' : ''}`} href="#home" aria-label="Prime Care home">
    <span className="brand__seal"><span>PC</span></span>
    <span className="brand__words"><strong>PRIME CARE</strong><small>INTEGRATED FACILITY SERVICES</small></span>
  </a>
}

function FlipButton({ href, label, arrow = '↗', className = '', onClick, target, rel }) {
  const rotations = [360, 270, 180, 90]
  return <a href={href} className={`flip-button ${className}`} aria-label={label} onClick={onClick} target={target} rel={rel}>
    <span className="flip-button__rotor">
      <span className="flip-button__measure" aria-hidden="true">{label}<span>{arrow}</span></span>
      {rotations.map((rotation, index) => <span className="flip-button__face" style={{ transform: `rotateX(${rotation}deg) translateZ(28px)` }} aria-hidden="true" key={index}><span className="flip-button__content">{label}<span>{arrow}</span></span><span className="flip-button__gloss" /></span>)}
    </span>
  </a>
}

function CommitmentsSlider() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const slideRef = useRef(null)
  const reducedMotion = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (paused || hovered || focused || reducedMotion.current) return undefined
    const timer = window.setInterval(() => setActive((index) => (index + 1) % commitments.length), 6000)
    return () => window.clearInterval(timer)
  }, [active, paused, hovered, focused])

  useLayoutEffect(() => {
    if (!slideRef.current || reducedMotion.current) return
    gsap.fromTo(slideRef.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' })
  }, [active])

  const move = (offset) => setActive((index) => (index + offset + commitments.length) % commitments.length)
  const selected = commitments[active]

  return <section className="commitments section section--soft" id="testimonials" aria-label="Client commitments">
    <div className="container commitments__grid">
      <div className="commitments__intro" data-reveal><p className="eyebrow"><span /> 08 — Our commitment</p><h2>Client stories,<br /><em>in time.</em></h2><p>Prime Care is preparing its proposed services and has no client testimonials to share yet. For now, these are the commitments we intend to bring to every service arrangement.</p></div>
      <div className="commitment-slider" data-reveal onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
        <div className="commitment-slider__top"><span>THE PRIME CARE COMMITMENT</span><span>{String(active + 1).padStart(2, '0')} <i>/</i> {String(commitments.length).padStart(2, '0')}</span></div>
        <div className="commitment-slider__body" ref={slideRef} key={selected.label}>
          <span className="commitment-slider__quote" aria-hidden="true">“</span>
          <blockquote>{selected.quote}</blockquote>
          <p><span /> {selected.label}</p>
        </div>
        <div className="commitment-slider__bottom">
          <div className="commitment-slider__dots" role="group" aria-label="Choose a commitment">{commitments.map((commitment, index) => <button type="button" key={commitment.label} aria-label={`Show commitment ${index + 1}: ${commitment.label}`} aria-current={index === active ? 'true' : undefined} onClick={() => setActive(index)}><span /></button>)}</div>
          <div className="commitment-slider__controls"><button type="button" aria-label={paused ? 'Play automatic slider' : 'Pause automatic slider'} onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'} <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span></button><button type="button" aria-label="Previous commitment" onClick={() => move(-1)}>←</button><button type="button" aria-label="Next commitment" onClick={() => move(1)}>→</button></div>
        </div>
      </div>
    </div>
  </section>
}

function Icon({ name }) {
  const paths = {
    spark: <><path d="m24 4 4.2 14.8L43 24l-14.8 4.2L24 43l-4.2-14.8L5 24l14.8-5.2L24 4Z"/><path d="m39 5 1.5 5.5L46 12l-5.5 1.5L39 19l-1.5-5.5L32 12l5.5-1.5L39 5Z"/></>,
    pest: <><ellipse cx="24" cy="29" rx="8" ry="11"/><circle cx="24" cy="14" r="5"/><path d="M17 23 9 18m22 5 8-5M16 30H7m18-14V8m7 22h9M18 38l-5 5m17-5 5 5M10 25l-4-4m34 4 4-4"/></>,
    tools: <><path d="M9 9a11 11 0 0 0 14 14l14 14a4 4 0 0 0 6-6L29 17A11 11 0 0 0 15 3l7 7-7 7-6-8Z"/></>,
    bolt: <path d="M27 3 10 27h12l-2 18 18-26H26l1-16Z"/>,
  }
  return <svg className="service-icon" viewBox="0 0 48 48" aria-hidden="true">{paths[name]}</svg>
}

function Skyline() {
  const buildings = [
    { x: 0, w: 13, h: 44 }, { x: 12, w: 16, h: 59 }, { x: 27, w: 12, h: 37 },
    { x: 39, w: 20, h: 75 }, { x: 58, w: 14, h: 47 }, { x: 72, w: 17, h: 62 }, { x: 88, w: 12, h: 43 },
  ]
  return <svg className="skyline" viewBox="0 0 100 82" preserveAspectRatio="none" aria-hidden="true">
    {buildings.map((b, bi) => <g key={b.x}>
      <rect x={b.x} y={82 - b.h} width={b.w} height={b.h} fill={bi % 2 ? '#4a0e1c' : '#62192b'} />
      {Array.from({ length: Math.floor((b.h - 8) / 9) }, (_, row) => Array.from({ length: Math.max(1, Math.floor(b.w / 5)) }, (_, col) => <rect key={`${row}-${col}`} x={b.x + 2 + col * 5} y={82 - b.h + 4 + row * 9} width="1.6" height="3" fill={(row + col) % 4 === 0 ? '#f2d6a3' : '#f3dfe2'} opacity=".9" />))}
    </g>)}
  </svg>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  useLayoutEffect(() => {
    const removeHoverListeners = []
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro.from('.hero__copy > *', { y: 24, opacity: 0, duration: 0.72, stagger: 0.1 })
        .from('.hero__art', { x: 30, opacity: 0, duration: 0.9 }, '-=0.55')
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 28, opacity: 0, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 86%', once: true },
        })
      })
      gsap.utils.toArray('.arrow-hover').forEach((target) => {
        const arrow = target.querySelector('[data-arrow-icon]')
        if (!arrow) return
        const enter = () => gsap.to(arrow, { x: 3, y: -3, duration: 0.22, ease: 'power2.out' })
        const leave = () => gsap.to(arrow, { x: 0, y: 0, duration: 0.25, ease: 'power2.out' })
        target.addEventListener('pointerenter', enter)
        target.addEventListener('pointerleave', leave)
        removeHoverListeners.push(() => {
          target.removeEventListener('pointerenter', enter)
          target.removeEventListener('pointerleave', leave)
        })
      })
      gsap.utils.toArray('.flip-button').forEach((button) => {
        const rotor = button.querySelector('.flip-button__rotor')
        const faces = button.querySelectorAll('.flip-button__face')
        const glosses = button.querySelectorAll('.flip-button__gloss')
        const primary = button.classList.contains('flip-button--primary')
        const enter = () => {
          gsap.to(rotor, { rotationX: 360, duration: 4, ease: 'none', overwrite: 'auto', transformPerspective: 1000 })
          gsap.to(faces, { backgroundColor: primary ? 'rgba(67,15,29,.78)' : 'rgba(131,28,57,.74)', color: '#fff', duration: 0.5, boxShadow: '0 8px 22px rgba(67,15,29,.22), inset 0 1px rgba(255,255,255,.35)', overwrite: 'auto' })
          gsap.fromTo(glosses, { xPercent: -100, opacity: 0 }, { xPercent: 15, opacity: 1, duration: 0.7, ease: 'power2.out', overwrite: 'auto' })
        }
        const leave = () => {
          gsap.to(rotor, { rotationX: 0, duration: 4, ease: 'none', overwrite: 'auto', transformPerspective: 1000 })
          gsap.to(faces, { backgroundColor: primary ? '#831c39' : '#fff', color: primary ? '#fff' : '#831c39', duration: 0.5, boxShadow: 'inset 0 10px 24px rgba(67,15,29,.08)', overwrite: 'auto' })
          gsap.to(glosses, { xPercent: 100, opacity: 0, duration: 0.35, ease: 'power2.in', overwrite: 'auto' })
        }
        button.addEventListener('pointerenter', enter)
        button.addEventListener('pointerleave', leave)
        removeHoverListeners.push(() => {
          button.removeEventListener('pointerenter', enter)
          button.removeEventListener('pointerleave', leave)
        })
      })
    })
    return () => {
      removeHoverListeners.forEach((remove) => remove())
      ctx.revert()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  return <>
    <header className="site-header">
      <div className="container header__inner"><Mark />
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav className={menuOpen ? 'nav nav--open' : 'nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#industries" onClick={closeMenu}>Industries</a><a href="#process" onClick={closeMenu}>Our process</a><a href="#testimonials" onClick={closeMenu}>Testimonials</a>
          <FlipButton className="flip-button--outline nav__contact" href="#contact" label="Contact" onClick={closeMenu} />
        </nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero__pattern" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow"><span /> Integrated facility services · Karachi</p>
            <h1>Complete care.<br /><em>One trusted</em><br />point of contact.</h1>
            <p className="hero__lead">Practical facility support for the places where people work, learn and live.</p>
            <div className="hero__actions"><FlipButton className="flip-button--primary" href="#services" label="Explore our services" arrow="↘" /><a className="text-link arrow-hover" href="#about">Get to know Prime Care <span data-arrow-icon aria-hidden="true">→</span></a></div>
            <p className="hero__note">A proposed business currently in preparation.</p>
          </div>
          <div className="hero__art" aria-label="Geometric illustration of a city skyline">
            <div className="hero__orb" />
            <div className="hero__frame"><Skyline /><div className="hero__diagonal hero__diagonal--one"/><div className="hero__diagonal hero__diagonal--two"/></div>
            <div className="hero__caption"><span>PRIME CARE</span><span>FACILITY SERVICES<br />KARACHI, PAKISTAN</span></div>
            <div className="hero__index">PC <span>— 01 / 04</span></div>
          </div>
        </div>
        <div className="hero__bottom"><div className="container"><span>People first. Places cared for.</span><span className="arrow-hover">Scroll to explore <b data-arrow-icon aria-hidden="true">↓</b></span></div></div>
      </section>

      <section className="intro section" id="about">
        <div className="container intro__grid">
          <div className="section-heading" data-reveal><p className="eyebrow"><span /> 01 — About us</p><h2>Facility care,<br /><em>made practical.</em></h2></div>
          <div className="intro__body" data-reveal>
            <p className="intro__lead">Prime Care Integrated Facility Services is a proposed facility support and management business being prepared to serve corporate, commercial, residential and institutional customers in Pakistan.</p>
            <p>Our intended service portfolio brings together cleaning and janitorial services, pest control and fumigation, general maintenance and civil work, and mechanical, electrical and plumbing support.</p>
            <p>We listen first, then propose a clear service arrangement focused on dependable delivery, professional conduct, open communication and value for money.</p>
            <a className="text-link arrow-hover" href="#process">How we work <span data-arrow-icon aria-hidden="true">→</span></a>
          </div>
        </div>
        <div className="container stats" data-reveal>
          <div><strong>4</strong><span>core service lines<br />under one roof</span></div><div><strong>1</strong><span>point of coordination<br />for your facility needs</span></div><div><strong>PK</strong><span>proposed operating city<br />Karachi, Pakistan</span></div><p>Preliminary profile. Company registration is pending.</p>
        </div>
      </section>

      <section className="purpose section section--soft" aria-label="Our mission and vision">
        <div className="container purpose__grid">
          <article className="purpose-card" data-reveal><div className="purpose-card__symbol purpose-card__symbol--target"><span /></div><div><p className="eyebrow">02 — Our mission</p><h2>Care that keeps<br /><em>things moving.</em></h2><p>To help clients maintain clean, orderly and well-supported workplaces and properties through practical facility solutions tailored to their requirements.</p></div><div className="purpose-card__shape purpose-card__shape--a" aria-hidden="true" /></article>
          <article className="purpose-card purpose-card--vision" data-reveal><div className="purpose-card__symbol purpose-card__symbol--eye"><span /></div><div><p className="eyebrow">03 — Our vision</p><h2>A partner you<br /><em>can count on.</em></h2><p>To become a trusted facility services partner recognized for dependable support, responsive service and consistent quality.</p></div><div className="purpose-card__shape purpose-card__shape--b" aria-hidden="true"><Skyline /></div></article>
        </div>
      </section>

      <section className="values section">
        <div className="container values__inner"><div data-reveal><p className="eyebrow"><span /> 04 — What guides us</p><h2>Good service starts<br />with <em>good values.</em></h2><p>We aim to listen to each client, agree the scope in writing, communicate openly and keep improving how we serve.</p></div>
          <div className="values__list" data-reveal>{['Reliability', 'Professionalism', 'Service quality', 'Accountability', 'Customer focus', 'Continuous improvement'].map((v, i) => <div className="arrow-hover" key={v}><span>0{i + 1}</span><strong>{v}</strong><b data-arrow-icon aria-hidden="true">↗</b></div>)}</div>
        </div>
      </section>

      <section className="services section section--soft" id="services">
        <div className="container"><div className="section-top" data-reveal><div><p className="eyebrow"><span /> 05 — Our services</p><h2>Four ways we<br /><em>support your space.</em></h2></div><p>One coordinated relationship for the everyday needs of your facility. Each service begins with an agreed scope and schedule.</p></div>
          <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number} data-reveal onMouseEnter={(event) => gsap.to(event.currentTarget, { y: -5, duration: 0.24, ease: 'power2.out' })} onMouseLeave={(event) => gsap.to(event.currentTarget, { y: 0, duration: 0.3, ease: 'power2.out' })}>
            <div className="service-card__top"><span className="service-card__number">{service.number}</span><span className="service-card__icon"><Icon name={service.icon} /></span></div>
            <h3>{service.title}</h3><p className="service-card__description">{service.description}</p>
            <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="service-card__foot">Scope, schedule and staffing agreed in writing before commencement.</p>
          </article>)}</div>
        </div>
      </section>

      <section className="industries section" id="industries">
        <div className="container"><div className="section-top" data-reveal><div><p className="eyebrow"><span /> 06 — Who we serve</p><h2>Spaces with<br /><em>different needs.</em></h2></div><p>We’re preparing to support a range of properties and workplaces. Every arrangement is shaped around the site.</p></div>
          <div className="industry-list" data-reveal>{industries.map(([title, desc], i) => <article className="industry-row arrow-hover" key={title}><span className="industry-row__number">0{i + 1}</span><h3>{title}</h3><p>{desc}</p><span className="industry-row__arrow" data-arrow-icon aria-hidden="true">↗</span></article>)}</div>
        </div>
      </section>

      <section className="process section section--burgundy" id="process">
        <div className="container"><div className="section-top" data-reveal><div><p className="eyebrow eyebrow--light"><span /> 07 — Our process</p><h2>A clear start.<br /><em>A reliable routine.</em></h2></div><p>We make the details clear before any service begins.</p></div>
          <div className="process-grid" data-reveal>{process.map((step, i) => <article key={step}><span>{String(i + 1).padStart(2, '0')}</span><p>{step}</p></article>)}</div>
          <p className="process__note">Services commence only after formal approval and completion of applicable requirements.</p>
        </div>
      </section>

      <CommitmentsSlider />

      <section className="contact section" id="contact">
        <div className="container contact__grid"><div data-reveal><p className="eyebrow"><span /> 09 — Contact us</p><h2>Let’s talk about<br /><em>your facility.</em></h2><p>Tell us what your space needs. We’ll listen, understand the site and discuss a practical next step.</p><FlipButton className="flip-button--primary" href="https://wa.me/923323650456" target="_blank" rel="noreferrer" label="Chat on WhatsApp" /></div>
          <div className="contact-details" data-reveal><a className="arrow-hover" href="tel:+923323650456"><span>PHONE / WHATSAPP</span><strong>0332 365 0456</strong><b data-arrow-icon aria-hidden="true">↗</b></a><a className="arrow-hover" href="mailto:yousuf@primecareifs.com"><span>EMAIL</span><strong>yousuf@primecareifs.com</strong><b data-arrow-icon aria-hidden="true">↗</b></a><a className="arrow-hover" href="mailto:info@primecareifs.com"><span>GENERAL ENQUIRIES</span><strong>info@primecareifs.com</strong><b data-arrow-icon aria-hidden="true">↗</b></a><a className="arrow-hover" href="https://primecareifs.com" target="_blank" rel="noreferrer"><span>WEBSITE</span><strong>primecareifs.com</strong><b data-arrow-icon aria-hidden="true">↗</b></a><div className="contact-details__address"><span>OFFICE ADDRESS</span><strong>To be confirmed</strong><small>Karachi, Pakistan</small></div></div>
        </div>
      </section>
    </main>

    <footer className="footer"><div className="container"><div className="footer__top"><Mark compact /><a className="footer__top-link arrow-hover" href="#home">Back to top <span data-arrow-icon aria-hidden="true">↑</span></a></div><div className="footer__bottom"><p>© {currentYear} Prime Care Integrated Facility Services (Private) Limited</p><p>Preliminary profile · Company registration pending</p></div><p className="footer__notice">Company status notice: This is a preliminary company profile. Incorporation has not been confirmed. Services will be offered only after the relevant business setup, staffing, approvals and operational arrangements are in place. No specific certifications, contracts, client references or past performance are claimed.</p></div></footer>
  </>
}

export default App
