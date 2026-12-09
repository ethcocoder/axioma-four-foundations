import { useState, type CSSProperties } from 'react'
import UniverseScene from './UniverseScene'
import { domains, type DomainId } from './domains'
import './styles.css'

function AxiomaMark() {
  return (
    <svg aria-hidden="true" className="brand-mark" viewBox="0 0 34 34" fill="none">
      <circle cx="17" cy="17" r="2.2" fill="currentColor" />
      <ellipse cx="17" cy="17" rx="13.2" ry="5.8" stroke="currentColor" strokeWidth="1.1" transform="rotate(-36 17 17)" />
      <ellipse cx="17" cy="17" rx="13.2" ry="5.8" stroke="currentColor" strokeOpacity=".55" strokeWidth="1.1" transform="rotate(37 17 17)" />
      <circle cx="28.2" cy="11.1" r="1.5" fill="currentColor" />
    </svg>
  )
}

export default function App() {
  const [activeId, setActiveId] = useState<DomainId>('physics')
  const activeIndex = domains.findIndex((domain) => domain.id === activeId)
  const active = domains[activeIndex]
  const next = domains[(activeIndex + 1) % domains.length]
  const [insightIndexById, setInsightIndexById] = useState<Record<DomainId, number>>({
    physics: 0,
    biology: 0,
    chemistry: 0,
    mathematics: 0,
  })
  const insightIndex = insightIndexById[active.id] % active.insights.length
  const activeInsight = active.insights[insightIndex]

  const showNextInsight = () => {
    setInsightIndexById((current) => ({ ...current, [active.id]: current[active.id] + 1 }))
  }

  return (
    <main className={`experience theme-${active.id}`}>
      <UniverseScene activeId={active.id} onSelect={setActiveId} />
      <div aria-hidden="true" className="ambient-wash" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Axioma home">
          <AxiomaMark />
          <span>AXIOMA</span>
        </a>
        <div className="edition"><span className="edition-dot" /> A FIELD GUIDE TO EXISTENCE <span className="edition-divider">/</span> 04 FORMS</div>
      </header>

      <section className="story-panel" aria-live="polite" aria-atomic="true">
        <div className="chapter-label"><span>{active.index}</span><i /> A PRINCIPLE OF REALITY</div>
        <p className="subject-label">{active.subject}</p>
        <h1 key={active.id} className="character-name">{active.title}</h1>
        <p className="epithet">{active.epithet}</p>
        <p className="thesis">“{active.thesis}”</p>
        <p className="description">{active.description}</p>
        <div className="facets" aria-label={`${active.subject} themes`}>
          {active.facets.map((facet) => <span key={facet}>{facet}</span>)}
        </div>
        <section className="discovery-card" aria-label={`${active.subject} field note`}>
          <div className="discovery-meta">
            <span>FIELD NOTE {String(insightIndex + 1).padStart(2, '0')} / {String(active.insights.length).padStart(2, '0')}</span>
            <span>{activeInsight.label}</span>
          </div>
          <p>{activeInsight.text}</p>
          <button className="discovery-next" onClick={showNextInsight} aria-label={`Show another ${active.subject} discovery`}>
            FIND ANOTHER DETAIL <span aria-hidden="true">↗</span>
          </button>
        </section>
        <button className="next-button" onClick={() => setActiveId(next.id)}>
          <span>MEET THE NEXT PRINCIPLE</span>
          <strong>{next.subject}</strong>
          <span aria-hidden="true" className="next-arrow">↗</span>
        </button>
      </section>

      <nav className="domain-nav" aria-label="Choose a principle">
        {domains.map((domain) => {
          const selected = domain.id === active.id
          return (
            <button
              key={domain.id}
              aria-pressed={selected}
              aria-label={`${domain.index} ${domain.subject}${selected ? ', selected' : ''}`}
              className={`domain-tab ${selected ? 'is-active' : ''}`}
              onClick={() => setActiveId(domain.id)}
            >
              <span className="tab-number">{domain.index}</span>
              <span className="tab-orb" style={{ '--orb-color': domain.color } as CSSProperties} />
              <span className="tab-name">{domain.subject}</span>
            </button>
          )
        })}
      </nav>

      <div className="explore-hint"><span className="mouse-mark"><i /></span> SELECT A FORM · DRAG TO TURN</div>
      <a
        className="image-credit"
        href="https://science.nasa.gov/missions/webb/webb-celebrates-first-year-of-science-with-close-up-on-birth-of-sun-like-stars/"
        target="_blank"
        rel="noreferrer"
      >
        NEBULA IMAGE <span>NASA / ESA / CSA / STScI</span>
      </a>
      <div className="corner-index" aria-hidden="true">AX—04 <span>·</span> 20:26</div>
    </main>
  )
}
