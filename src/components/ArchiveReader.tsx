import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  archiveGroupMap,
  archiveGroups,
  archiveMap,
  bowlSteps,
  cityNodes,
  flipCards,
  folklorePages,
  skullRows,
  type ArchiveFile,
  type ArchiveGroup,
} from '../data/archives'
import { copy } from '../copy'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { useSound } from '../context/SoundContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Bi } from './Bi'
import { LabCat } from './LabCat'
import { PurrVoiceprint } from './PurrVoiceprint'
import './ArchiveReader.css'

export function ArchiveReader() {
  const { t } = useLocale()
  const [groupId, setGroupId] = useState<ArchiveGroup['id']>('bio')
  const [activeId, setActiveId] = useState('purr')
  const { stop } = useSound()
  const group = archiveGroupMap[groupId]
  const file = archiveMap[activeId]

  useEffect(() => {
    stop()
    return () => stop()
  }, [activeId, stop])

  const pickGroup = (next: ArchiveGroup) => {
    setGroupId(next.id)
    setActiveId(next.fileIds[0])
  }

  return (
    <section id="archive" className="arch" aria-label={t(ui.archiveLabel)}>
      <div className="container arch__head">
        <p className="arch__kicker en">{copy.kickers.archive}</p>
        <h2 className="arch__title">
          <Bi text={ui.archiveTitle} tone="display" align="center" />
        </h2>
      </div>

      <div className="container">
        <CatStage groupId={groupId} onPick={pickGroup} />
        <TalkStage group={group} file={file} onAsk={(id) => setActiveId(id)} />
      </div>
    </section>
  )
}

function CatStage({
  groupId,
  onPick,
}: {
  groupId: ArchiveGroup['id']
  onPick: (next: ArchiveGroup) => void
}) {
  const { t } = useLocale()
  const reduced = useReducedMotion()
  const refs = useRef(new Map<string, HTMLButtonElement>())
  const prev = useRef(new Map<string, DOMRect>())

  const pick = (item: ArchiveGroup) => {
    refs.current.forEach((el, id) => prev.current.set(id, el.getBoundingClientRect()))
    onPick(item)
  }

  useLayoutEffect(() => {
    if (reduced || prev.current.size === 0) {
      prev.current.clear()
      return
    }
    const moves: { el: HTMLButtonElement; dx: number; dy: number; sx: number; sy: number }[] = []
    refs.current.forEach((el, id) => {
      const first = prev.current.get(id)
      if (!first) return
      const last = el.getBoundingClientRect()
      moves.push({
        el,
        dx: first.left - last.left,
        dy: first.top - last.top,
        sx: first.width / Math.max(last.width, 1),
        sy: first.height / Math.max(last.height, 1),
      })
    })
    prev.current.clear()
    moves.forEach(({ el, dx, dy, sx, sy }) => {
      el.style.transition = 'none'
      el.style.transformOrigin = '0 0'
      el.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`
    })
    const frame = window.requestAnimationFrame(() => {
      moves.forEach(({ el }) => {
        el.style.transition = 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)'
        el.style.transform = ''
      })
    })
    const clear = (event: TransitionEvent) => {
      const el = event.currentTarget as HTMLButtonElement
      el.style.transition = ''
      el.style.transformOrigin = ''
    }
    moves.forEach(({ el }) => el.addEventListener('transitionend', clear, { once: true }))
    return () => {
      window.cancelAnimationFrame(frame)
      moves.forEach(({ el }) => el.removeEventListener('transitionend', clear))
    }
  }, [groupId, reduced])

  return (
    <div className="arch__stage">
      <div className="arch__cats" role="tablist" aria-label={t(ui.archiveIndex)}>
        {archiveGroups.map((item) => {
          const on = item.id === groupId
          return (
            <button
              key={item.id}
              ref={(el) => {
                if (el) refs.current.set(item.id, el)
                else refs.current.delete(item.id)
              }}
              type="button"
              role="tab"
              className={`arch__cat${on ? ' is-on' : ''}`}
              aria-selected={on}
              aria-label={t(item.label)}
              onClick={() => pick(item)}
            >
              <LabCat
                id={item.cat}
                follow={on}
                decorative={!on}
                label={on ? t(item.label) : undefined}
              />
              <span className="arch__cat-unit">
                <Bi text={item.label} tone="compact" align="center" />
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function TalkStage({
  group,
  file,
  onAsk,
}: {
  group: ArchiveGroup
  file: ArchiveFile
  onAsk: (id: string) => void
}) {
  const others = group.fileIds.filter((id) => id !== file.id)
  return (
    <div className="talk">
      <article className="talk__bubble" key={file.id}>
        <p className="talk__who">
          <Bi text={group.label} tone="compact" row />
        </p>
        <h3 className="talk__ask">
          <Bi text={file.title} tone="display" />
        </h3>
        {file.kind !== 'purr' && file.kind !== 'blink' && (
          <div className="talk__stage">
            {file.kind === 'skull' && <SkullExhibit />}
            {file.kind === 'flip' && <FlipExhibit />}
            {file.kind === 'folklore' && <FolkloreExhibit />}
            {file.kind === 'network' && <NetworkExhibit />}
          </div>
        )}
        {file.kind === 'purr' ? (
          <PurrTalk observation={file.observation} />
        ) : (
          <>
            {file.kind !== 'folklore' && (
              <p className="talk__say">
                <Bi text={file.observation} rich />
              </p>
            )}
            {file.catNote && (
              <p className="talk__note">
                <Bi text={file.catNote} />
              </p>
            )}
            {others.length > 0 && (
              <div className="talk__more">
                {others.map((id) => (
                  <button key={id} type="button" className="arch-btn" onClick={() => onAsk(id)}>
                    <Bi text={ui.talkAsk} tone="compact" />
                    <span aria-hidden="true"> · </span>
                    <Bi text={archiveMap[id].title} tone="compact" />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
        {file.kind !== 'purr' && file.kind !== 'blink' && file.kind !== 'flip' && file.kind !== 'network' && file.kind !== 'folklore' && (
          <p className="talk__src">
            <Bi text={ui.sources} tone="compact" row />
            {file.sources.map((id) => (
              <a key={id} href={`#source-${id}`}>
                {id}
              </a>
            ))}
          </p>
        )}
      </article>
    </div>
  )
}

const purrMp3 = './audio/cat-purr.mp3'
const purrOgg = './audio/cat-purr.ogg'

function splitLastParagraph(text: ArchiveFile['observation']) {
  const cut = (value: string) => {
    const at = value.lastIndexOf('\n\n')
    if (at < 0) return { lead: value, last: '' }
    return { lead: value.slice(0, at), last: value.slice(at + 2) }
  }
  const zh = cut(text.zh)
  const en = cut(text.en)
  return {
    lead: { zh: zh.lead, en: en.lead },
    last: { zh: zh.last, en: en.last },
  }
}

function PurrTalk({ observation }: { observation: ArchiveFile['observation'] }) {
  const { lead, last } = splitLastParagraph(observation)
  return (
    <>
      <p className="talk__say">
        <Bi text={lead} rich />
      </p>
      <PurrPlayer />
      {last && (
        <p className="talk__say talk__say--after">
          <Bi text={last} rich />
        </p>
      )}
    </>
  )
}

function PurrPlayer() {
  const { t } = useLocale()
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    return () => {
      audio?.pause()
    }
  }, [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      audio.currentTime = 0
      setPlaying(false)
      return
    }
    try {
      audio.currentTime = 0
      await audio.play()
      setPlaying(true)
      setFailed(false)
    } catch {
      setFailed(true)
      setPlaying(false)
    }
  }

  return (
    <div className="purr-play">
      <audio
        ref={audioRef}
        preload="auto"
        onEnded={() => setPlaying(false)}
        onError={() => {
          setFailed(true)
          setPlaying(false)
        }}
      >
        <source src={purrMp3} type="audio/mpeg" />
        <source src={purrOgg} type="audio/ogg" />
      </audio>
      <button
        type="button"
        className="purr-card"
        aria-pressed={playing}
        aria-label={t(ui.purrListen)}
        onClick={() => void toggle()}
      >
        <PurrVoiceprint live={playing} />
      </button>
      <p className="purr-card__label">
        <Bi text={ui.purrListen} tone="compact" />
      </p>
      {failed && (
        <p className="purr__cap" role="status">
          <Bi text={ui.purrPlayFail} tone="compact" />
        </p>
      )}
    </div>
  )
}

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
        {view === 'section' && (
          <>
            {' · '}
            <Bi text={ui.skullCavity} tone="compact" />
          </>
        )}
      </p>
      {view === 'life' && (
        <p className="arch-reveal">
          <Bi text={copy.archive.skullFind} />
        </p>
      )}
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
              <Bi text={ui.flipHint} tone="compact" />
              {' · '}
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
  const { t } = useLocale()
  const [page, setPage] = useState(0)
  const [swapped, setSwapped] = useState(false)
  const current = folklorePages[page]
  return (
    <div className="folk">
      <figure className={`folk__stage folk__stage--${current.id}`}>
        <img src={current.photo} alt={t(current.record)} />
        <figcaption className="folk__place">
          <Bi text={current.place} tone="compact" />
        </figcaption>
      </figure>
      <p className="purr__cap">
        <Bi text={current.record} tone="compact" />
      </p>
      <p className="folk__body">
        <Bi text={current.body} rich />
      </p>
      <div className="arch-actions">
        <button
          type="button"
          className="arch-btn"
          onClick={() => {
            setPage((p) => (p === 0 ? 1 : 0))
            setSwapped(true)
          }}
        >
          <Bi text={ui.folkSwap} tone="compact" />
        </button>
      </div>
      {swapped && (
        <p className="arch-reveal" role="status">
          <Bi text={copy.archive.files.folklore.observation} />
        </p>
      )}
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
        <Bi text={copy.archive.netTitle} tone="compact" />
        {' · '}
        <Bi text={copy.archive.netCenter} tone="compact" />
      </p>
      <p className="net__legend">
        <span className="net__key"><i /><Bi text={ui.netResources} tone="compact" row /></span>
        <span className="net__key"><i /><Bi text={ui.netCare} tone="compact" row /></span>
        <span className="net__key"><i /><Bi text={ui.netRules} tone="compact" row /></span>
        <span className="net__key"><i /><Bi text={ui.netAttention} tone="compact" row /></span>
        <Bi text={ui.netTagNote} tone="compact" />
      </p>
      <div className="net__stage">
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
        {cityNodes.map((n) => (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
            <circle r="7" className={selected === n.id ? 'is-on' : ''} />
            <text y={n.y > 214 ? 20 : -16} textAnchor="middle">
              {n.label[lang]}
            </text>
          </g>
        ))}
      </svg>
      <div className="net__cat" aria-hidden="true">
        <LabCat id="snow" follow={false} decorative />
      </div>
      </div>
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
        <Bi text={node.text} rich />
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
        <>
          <p className="purr__cap">
            <Bi text={copy.archive.netCase} tone="compact" />
          </p>
          <ol className="net__steps">
            {bowlSteps.slice(0, step).map((s) => (
              <li key={s.id}>
                <Bi text={s.label} tone="compact" />
              </li>
            ))}
          </ol>
        </>
      )}
      {step >= 3 && (
        <p className="arch-reveal">
          <Bi text={copy.archive.netEnd} />
        </p>
      )}
    </div>
  )
}
