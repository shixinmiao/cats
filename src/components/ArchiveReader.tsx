import { useEffect, useState } from 'react'
import {
  archiveGroups,
  archiveIntro,
  archiveMap,
  bowlSteps,
  cityNodes,
  flipCards,
  folklorePages,
  skullRows,
  type ArchiveFile,
} from '../data/archives'
import { copy } from '../copy'
import { catDefinition } from '../data/catAvatar'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { useSound } from '../context/SoundContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Bi } from './Bi'
import './ArchiveReader.css'

function useNarrow(max: number): boolean {
  const [narrow, setNarrow] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(`(max-width: ${max}px)`).matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${max}px)`)
    const on = () => setNarrow(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [max])
  return narrow
}

export function ArchiveReader() {
  const { t } = useLocale()
  const narrow = useNarrow(767)
  const [activeId, setActiveId] = useState('purr')
  const { stop } = useSound()

  useEffect(() => {
    stop()
    return () => stop()
  }, [activeId, stop])

  const file = archiveMap[activeId]

  return (
    <section id="archive" className="arch" aria-label={t(ui.archiveLabel)}>
      <div className="container arch__head">
        <p className="arch__kicker en">{copy.kickers.archive}</p>
        <h2 className="arch__title">
          <Bi text={ui.archiveTitle} tone="display" align="center" />
        </h2>
        <p className="arch__intro">
          <Bi text={archiveIntro} align="center" />
        </p>
      </div>

      {narrow ? (
        <div className="container arch__acc">
          {archiveGroups.map((g) => (
            <div key={g.id} className="arch__group">
              <h3 className="arch__group-title">
                <Bi text={g.label} tone="compact" row />
              </h3>
              {g.fileIds.map((id) => {
                const item = archiveMap[id]
                const open = activeId === id
                return (
                  <div key={id} className="arch__item">
                    <button
                      type="button"
                      className="arch__acc-btn"
                      aria-expanded={open}
                      onClick={() => setActiveId(open ? id : id)}
                    >
                      <Bi text={item.title} tone="compact" />
                    </button>
                    {open && <Exhibit file={item} />}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      ) : (
        <div className="container arch__grid">
          <nav className="arch__nav" aria-label={t(ui.archiveIndex)}>
            {archiveGroups.map((g) => (
              <div key={g.id} className="arch__group">
                <h3 className="arch__group-title">
                  <Bi text={g.label} tone="compact" row />
                </h3>
                {g.fileIds.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={`arch__nav-btn${activeId === id ? ' is-on' : ''}`}
                    aria-current={activeId === id ? 'true' : undefined}
                    onClick={() => setActiveId(id)}
                  >
                    <Bi text={archiveMap[id].title} tone="compact" />
                  </button>
                ))}
              </div>
            ))}
          </nav>
          <Exhibit file={file} />
        </div>
      )}
    </section>
  )
}

function Exhibit({ file }: { file: ArchiveFile }) {
  return (
    <article className="arch-file" key={file.id}>
      <h3 className="arch-file__title">
        <Bi text={file.title} tone="display" />
      </h3>
      <div className="arch-file__stage">
        {file.kind === 'purr' && <PurrExhibit />}
        {file.kind === 'skull' && <SkullExhibit />}
        {file.kind === 'blink' && <BlinkExhibit />}
        {file.kind === 'flip' && <FlipExhibit />}
        {file.kind === 'folklore' && <FolkloreExhibit />}
        {file.kind === 'network' && <NetworkExhibit />}
      </div>
      <p className="arch-file__obs">
        <Bi text={file.observation} rich />
      </p>
      <p className="arch-file__cat">
        <span className="cat-tag">
          <Bi text={ui.catNote} tone="compact" row />
        </span>
        <Bi text={file.catNote} />
      </p>
      <p className="arch-file__src">
        <Bi text={ui.sources} tone="compact" row />
        {file.sources.map((id) => (
          <a key={id} href={`#source-${id}`}>
            {id}
          </a>
        ))}
      </p>
    </article>
  )
}

const WAVE =
  'M0 40 Q15 18 30 40 T60 40 T90 40 T120 40 T150 40 T180 40 T210 40 T240 40 T270 40 T300 40 T330 40 T360 40 T390 40 T420 40 T450 40 T480 40'

function PurrExhibit() {
  const reduced = useReducedMotion()
  const { enable, playPurr, stop } = useSound()
  const [mode, setMode] = useState<'idle' | 'wave' | 'listen'>('idle')
  const [note, setNote] = useState<'idle' | 'synth' | 'unavailable'>('idle')
  const [asked, setAsked] = useState(false)

  useEffect(() => {
    let timer = 0
    const api = {
      arm(ms: number, fn: () => void) {
        window.clearTimeout(timer)
        timer = window.setTimeout(fn, ms)
      },
      clear() {
        window.clearTimeout(timer)
      },
    }
    purrTimer = api
    return () => {
      api.clear()
      stop()
      purrTimer = null
    }
  }, [stop])

  const onWave = () => {
    purrTimer?.clear()
    stop()
    setMode('wave')
    setNote('synth')
  }

  const onListen = async () => {
    purrTimer?.clear()
    const ok = await enable()
    setAsked(true)
    if (!ok) {
      setMode('wave')
      setNote('unavailable')
      return
    }
    setMode('listen')
    setNote('synth')
    playPurr(6)
    purrTimer?.arm(6000, () => setMode('wave'))
  }

  const onStop = () => {
    purrTimer?.clear()
    stop()
    setMode('wave')
  }

  const moving = mode !== 'idle' && !reduced

  return (
    <div className={`purr${mode === 'listen' && !reduced ? ' is-live' : ''}`}>
      <svg className={`purr__wave${moving ? ' is-on' : ''}`} viewBox="0 0 360 80" aria-hidden="true">
        <path d={WAVE} fill="none" stroke="#27387f" strokeWidth="2" />
      </svg>
      <p className="purr__cap">
        <Bi text={note === 'synth' ? ui.purrSynth : note === 'unavailable' ? ui.purrUnavailable : ui.purrIdle} tone="compact" />
      </p>
      <div className="arch-actions">
        <button type="button" className="arch-btn" onClick={() => void onListen()}>
          <Bi text={ui.listenPurr} tone="compact" />
        </button>
        <button type="button" className="arch-btn" onClick={onWave}>
          <Bi text={ui.waveOnly} tone="compact" />
        </button>
        {mode === 'listen' && (
          <button type="button" className="arch-btn" onClick={onStop}>
            <Bi text={ui.stop} tone="compact" />
          </button>
        )}
      </div>
      {asked && (
        <p className="arch-reveal" role="status">
          <Bi text={ui.purrAsk} />
        </p>
      )}
    </div>
  )
}

let purrTimer: { arm: (ms: number, fn: () => void) => void; clear: () => void } | null = null

function SkullExhibit() {
  const [view, setView] = useState<'pair' | 'section' | 'life'>('pair')
  return (
    <div className="skull">
      {view !== 'life' && (
        <div className="skull__pair" aria-hidden="true">
          <SkullHead name={ui.skullWild} wide={view === 'section'} />
          <SkullHead name={ui.skullHome} wide={false} />
        </div>
      )}
      {view === 'life' && (
        <div className="skull__table-wrap">
          <p className="skull__table-title">
            <Bi text={ui.skullLifeTitle} tone="display" />
          </p>
          <p className="skull__note">
            <Bi text={ui.skullLifeNote} tone="compact" />
          </p>
          <table className="skull__table">
            <thead>
              <tr>
                <th><Bi text={ui.skullAngle} tone="compact" /></th>
                <th><Bi text={ui.skullWildCol} tone="compact" /></th>
                <th><Bi text={ui.skullHomeCol} tone="compact" /></th>
              </tr>
            </thead>
            <tbody>
              {skullRows.map((row) => (
                <tr key={row.angle.en}>
                  <th scope="row"><Bi text={row.angle} tone="compact" /></th>
                  <td><Bi text={row.wild} tone="compact" /></td>
                  <td><Bi text={row.home} tone="compact" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="purr__cap">
        <Bi text={view === 'section' ? ui.skullSection : ui.skullOutline} tone="compact" />
      </p>
      <div className="arch-actions">
        <button type="button" className="arch-btn" aria-pressed={view === 'section'} onClick={() => setView(view === 'section' ? 'pair' : 'section')}>
          <Bi text={ui.skullMeasure} tone="compact" />
        </button>
        <button type="button" className="arch-btn" aria-pressed={view === 'life'} onClick={() => setView(view === 'life' ? 'pair' : 'life')}>
          <Bi text={ui.skullLife} tone="compact" />
        </button>
      </div>
    </div>
  )
}

function SkullHead({ name, wide }: { name: { zh: string; en: string }; wide: boolean }) {
  return (
    <figure className="skull__fig">
      <svg viewBox="0 0 120 110" className="skull__svg">
        <ellipse cx="60" cy="58" rx="34" ry="30" fill="none" stroke="#27387f" strokeWidth="2.5" />
        <path d="M34 28 L42 12 L52 30 M86 28 L78 12 L68 30" fill="none" stroke="#27387f" strokeWidth="2.5" />
        {wide && <ellipse cx="60" cy="56" rx="18" ry="14" fill="rgba(231,189,66,0.45)" />}
      </svg>
      <figcaption>
        <Bi text={name} tone="compact" align="center" />
      </figcaption>
    </figure>
  )
}

function BlinkExhibit() {
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [done, setDone] = useState(false)
  const [frame, setFrame] = useState<'open' | 'half'>('open')

  useEffect(() => {
    if (!playing) return
    const t = window.setTimeout(() => {
      setPlaying(false)
      setDone(true)
    }, 1800)
    return () => window.clearTimeout(t)
  }, [playing])

  return (
    <div className="blink">
      <div className="blink__you" aria-hidden="true">
        <span className={`visitor-eye${playing ? ' is-play' : ''}${frame === 'half' ? ' is-half' : ''}`} />
        <span className={`visitor-eye${playing ? ' is-play' : ''}${frame === 'half' ? ' is-half' : ''}`} />
      </div>
      <svg viewBox="0 0 120 110" className={`blink__cat${playing ? ' is-play' : ''}${frame === 'half' ? ' is-half' : ''}`} aria-hidden="true">
        <path d={catDefinition.body.path} fill="#27387f" />
        <ellipse className="cat-eye" cx="41" cy="43" rx="3.2" ry="5" fill="#e7bd42" />
        <ellipse className="cat-eye" cx="59" cy="43" rx="3.2" ry="5" fill="#e7bd42" />
      </svg>
      <div className="arch-actions">
        {reduced ? (
          <>
            <button type="button" className="arch-btn" aria-pressed={frame === 'open'} onClick={() => setFrame('open')}>
              <Bi text={ui.eyesOpen} tone="compact" />
            </button>
            <button type="button" className="arch-btn" aria-pressed={frame === 'half'} onClick={() => setFrame('half')}>
              <Bi text={ui.eyesHalf} tone="compact" />
            </button>
          </>
        ) : (
          <button
            type="button"
            className="arch-btn"
            onClick={() => {
              setDone(false)
              setPlaying(false)
              window.requestAnimationFrame(() => setPlaying(true))
            }}
          >
            <Bi text={ui.slowBlink} tone="compact" />
          </button>
        )}
      </div>
      {(done || (reduced && frame === 'half')) && (
        <p className="arch-reveal" role="status">
          <Bi text={ui.blinkBack} />
          <span className="arch-reveal__tag">
            <Bi text={ui.blinkDemo} tone="compact" />
          </span>
        </p>
      )}
    </div>
  )
}

function FlipExhibit() {
  return (
    <div className="flips">
      {flipCards.map((card) => (
        <FlipCard key={card.id} card={card} />
      ))}
    </div>
  )
}

function FlipCard({ card }: { card: (typeof flipCards)[number] }) {
  const [back, setBack] = useState(false)
  return (
    <article className="flip">
      <div className="flip__face">
        {back ? (
          <>
            <p className="flip__tag">
              <Bi text={ui.flipCat} tone="compact" />
            </p>
            <p>
              <Bi text={card.confession} />
            </p>
            <p className="flip__hint">
              <Bi text={card.hint} tone="compact" />
            </p>
          </>
        ) : (
          <>
            <p className="flip__tag">
              <Bi text={ui.flipHuman} tone="compact" />
            </p>
            <p>
              <Bi text={card.human} />
            </p>
          </>
        )}
      </div>
      <button type="button" className="arch-btn" aria-pressed={back} onClick={() => setBack((v) => !v)}>
        <Bi text={back ? ui.flipToHuman : ui.flipToCat} tone="compact" />
      </button>
    </article>
  )
}

function FolkloreExhibit() {
  const [page, setPage] = useState(0)
  const current = folklorePages[page]
  return (
    <div className="folk">
      <div className="folk__stage" aria-hidden="true">
        <div className={`folk__sheet folk__sheet--${current.id}`}>
          <Bi text={current.place} tone="compact" />
        </div>
        <svg viewBox="30 20 50 70" className="folk__cat">
          <path d={catDefinition.body.path} fill="#27387f" />
        </svg>
        <div className="folk__sheet folk__sheet--ghost" />
      </div>
      <p className="purr__cap">
        <Bi text={ui.folkScene} tone="compact" />
      </p>
      <p className="folk__body">
        <Bi text={current.body} rich />
      </p>
      <div className="arch-actions">
        <button type="button" className="arch-btn" onClick={() => setPage((p) => (p === 0 ? 1 : 0))}>
          <Bi text={ui.folkSwap} tone="compact" />
        </button>
      </div>
    </div>
  )
}

function NetworkExhibit() {
  const { lang } = useLocale()
  const [selected, setSelected] = useState(cityNodes[0].id)
  const [step, setStep] = useState(0)
  const node = cityNodes.find((n) => n.id === selected) ?? cityNodes[0]
  const lit = new Set<string>()
  if (step >= 1) lit.add('owner')
  if (step >= 2) lit.add('community')
  if (step >= 3) {
    lit.add('rescue')
    lit.add('community')
  }

  return (
    <div className="net">
      <p className="net__legend">
        <span className="net__key"><i /><Bi text={ui.netResources} tone="compact" row /></span>
        <span className="net__key"><i /><Bi text={ui.netCare} tone="compact" row /></span>
        <span className="net__key"><i /><Bi text={ui.netRules} tone="compact" row /></span>
        <span className="net__key"><i /><Bi text={ui.netAttention} tone="compact" row /></span>
        <Bi text={ui.netTagNote} tone="compact" />
      </p>
      <svg className="net__map" viewBox="0 0 520 430">
        {cityNodes.map((n) => (
          <line
            key={n.id}
            x1="260"
            y1="214"
            x2={n.x}
            y2={n.y}
            className={selected === n.id || lit.has(n.id) ? 'is-on' : ''}
          />
        ))}
        {step >= 3 && <line x1="260" y1="386" x2="430" y2="332" className="is-on" />}
        <path d={catDefinition.body.path} transform="translate(222 176) scale(0.72)" fill="#27387f" />
        {cityNodes.map((n) => (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
            <circle r="7" className={selected === n.id ? 'is-on' : ''} />
            <text y={n.y > 214 ? 20 : -16} textAnchor="middle">
              {n.label[lang]}
            </text>
          </g>
        ))}
      </svg>
      <div className="net__buttons">
        {cityNodes.map((n) => (
          <button
            key={n.id}
            type="button"
            className="arch-btn"
            aria-pressed={selected === n.id}
            onClick={() => setSelected(n.id)}
          >
            <Bi text={n.label} tone="compact" row />
          </button>
        ))}
      </div>
      <p className="net__rel">
        <Bi text={node.rel} tone="compact" />
      </p>
      <p className="net__text">
        <Bi text={node.text} />
      </p>
      <div className="arch-actions">
        {step === 0 ? (
          <button type="button" className="arch-btn" onClick={() => setStep(1)}>
            <Bi text={ui.netTrack} tone="compact" />
          </button>
        ) : (
          <button
            type="button"
            className="arch-btn"
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            disabled={step >= 3}
          >
            <Bi text={ui.netNext} tone="compact" />
          </button>
        )}
        <button type="button" className="arch-btn" onClick={() => setStep(0)}>
          <Bi text={ui.netReset} tone="compact" />
        </button>
      </div>
      {step > 0 && (
        <ol className="net__steps">
          {bowlSteps.slice(0, step).map((s) => (
            <li key={s.id}>
              <Bi text={s.label} tone="compact" />
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
