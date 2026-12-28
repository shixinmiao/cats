import { useEffect, useRef, useState } from 'react'
import { copy } from '../copy'
import { questions, quizIntro, settle, optionById, levelCards, type QuizResult } from '../data/quiz'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { fillBi } from '../i18n/text'
import { Bi } from './Bi'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { clearQuiz, loadQuiz, saveQuiz, type QuizPhase } from '../quiz/session'
import { shareLink } from '../quiz/exportPng'
import './QuizDesk.css'

export function QuizDesk() {
  const { t } = useLocale()
  const saved = useRef(loadQuiz())
  const [phase, setPhase] = useState<QuizPhase>(saved.current.phase)
  const [index, setIndex] = useState(saved.current.index)
  const [answers, setAnswers] = useState<Record<string, string>>(saved.current.answers)
  const first = useRef(true)

  useEffect(() => {
    saveQuiz({ v: 1, phase, index, answers })
  }, [phase, index, answers])

  useEffect(() => {
    if (first.current) {
      first.current = false
      if (phase === 'intro') return
    }
    document.getElementById('quiz-heading')?.focus()
  }, [phase, index])

  const question = questions[index]
  const chosen = question ? optionById(question, answers[question.id] ?? '') : undefined

  const pick = (optionId: string) => {
    if (!question) return
    setAnswers((prev) => ({ ...prev, [question.id]: optionId }))
  }

  const openFirst = () => {
    setPhase('scene')
    setIndex(0)
  }

  const next = () => {
    if (!question || !answers[question.id]) return
    if (index >= questions.length - 1) setPhase('result')
    else setIndex(index + 1)
  }

  const prev = () => {
    if (index === 0) setPhase('intro')
    else setIndex(index - 1)
  }

  const retry = () => {
    clearQuiz()
    setAnswers({})
    setIndex(0)
    setPhase('scene')
  }

  const result = phase === 'result' ? settle(answers) : null

  return (
    <section id="experiment" className="quiz" aria-label={t(ui.experimentLabel)}>
      <div className="container quiz__head">
        <p className="quiz__kicker en">{copy.kickers.experiment}</p>
        <h2 className="quiz__title">
          <Bi text={ui.experimentTitle} tone="display" align="center" />
        </h2>
      </div>
      <div className="container quiz__desk">
        {phase === 'intro' && (
          <div className="quiz__intro">
            <p>
              <Bi text={quizIntro} />
            </p>
            <button type="button" className="quiz-btn" onClick={openFirst}>
              <Bi text={ui.openFirst} tone="compact" align="center" />
            </button>
          </div>
        )}

        {phase === 'scene' && question && (
          <article className="scene">
            <h3 id="quiz-heading" tabIndex={-1} className="scene__title">
              <span className="scene__time">
                {question.time}
                {' · '}
                <Bi text={fillBi(copy.quiz.progress, { n: index + 1 })} tone="compact" row />
              </span>
              <Bi text={question.scene} tone="display" />
            </h3>
            <SceneArt questionId={question.id} />
            {chosen && (
              <p className="scene__receipt" role="status">
                <Bi text={chosen.receipt} />
              </p>
            )}
            {!chosen && (
              <p className="scene__hint">
                <Bi text={copy.quiz.needChoice} tone="compact" />
              </p>
            )}
            <fieldset className="scene__choices">
              <legend className="visually-hidden">{t(question.scene)}</legend>
              {question.options.map((opt) => (
                <label key={opt.id} className={`choice${chosen?.id === opt.id ? ' is-on' : ''}`}>
                  <input
                    type="radio"
                    name={question.id}
                    value={opt.id}
                    checked={chosen?.id === opt.id}
                    onChange={() => pick(opt.id)}
                  />
                  <Bi text={opt.action} />
                </label>
              ))}
            </fieldset>
            <div className="quiz__nav">
              <button type="button" className="quiz-btn quiz-btn--ghost" onClick={prev}>
                <Bi text={ui.prevScene} tone="compact" align="center" />
              </button>
              <button type="button" className="quiz-btn" onClick={next} disabled={!chosen}>
                <Bi text={index >= questions.length - 1 ? ui.collectRecord : ui.fileNote} tone="compact" align="center" />
              </button>
            </div>
          </article>
        )}

        {phase === 'result' && result && (
          <ResultView result={result} onRetry={retry} />
        )}
      </div>
    </section>
  )
}

const SCENE_IMAGE: Record<string, string> = {
  q1: './scenes/01.jpg',
  q2: './scenes/02.jpg',
  q3: './scenes/03.jpg',
  q4: './scenes/04.jpg',
  q5: './scenes/05.jpg',
}

function SceneArt({ questionId }: { questionId: string }) {
  const src = SCENE_IMAGE[questionId]
  if (!src) return null
  return (
    <div className="scene-art">
      <img src={src} alt="" />
    </div>
  )
}

function ResultView({
  result,
  onRetry,
}: {
  result: QuizResult
  onRetry: () => void
}) {
  const [flipped, setFlipped] = useState(false)
  const [preview, setPreview] = useState('')
  const [copyNote, setCopyNote] = useState('')
  const [manualUrl, setManualUrl] = useState('')
  const [shareNote, setShareNote] = useState('')
  const { lang, t } = useLocale()
  const reduced = useReducedMotion()
  const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
  const faces = levelCards[result.level.id]
  const face = flipped ? faces.back : faces.front
  const fileName = `cats-${result.level.id}-${flipped ? 'back' : 'front'}.jpg`

  useEffect(() => {
    setFlipped(false)
  }, [result.level.id])

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const takeBlob = async () => {
    const res = await fetch(face)
    if (!res.ok) throw new Error('card')
    return res.blob()
  }

  const download = async () => {
    try {
      const blob = await takeBlob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = fileName
      a.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 1500)
    } catch {
      setShareNote(t(ui.cardFailed))
    }
  }

  const share = async () => {
    try {
      const blob = await takeBlob()
      const file = new File([blob], fileName, { type: blob.type || 'image/jpeg' })
      const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean }
      const title = t(ui.shareTitle)
      const text = t(fillBi(ui.shareText, { title: result.level.name[lang] }))
      if (nav.canShare?.({ files: [file] }) && navigator.share) {
        try {
          await navigator.share({ files: [file], title, text })
          return
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') return
        }
      }
      const url = URL.createObjectURL(blob)
      setShareNote(t(ui.shareUnavailable))
      setPreview((old) => {
        if (old) URL.revokeObjectURL(old)
        return url
      })
    } catch {
      setShareNote(t(ui.cardFailed))
    }
  }

  const copy = async () => {
    const link = shareLink()
    try {
      await navigator.clipboard.writeText(link)
      setCopyNote(t(ui.copied))
      setManualUrl('')
    } catch {
      setCopyNote('')
      setManualUrl(link)
    }
  }

  return (
    <article className="result">
      <h3 id="quiz-heading" tabIndex={-1} className="visually-hidden">
        <Bi text={result.level.name} />
      </h3>
      <button
        type="button"
        className={`obs-card${flipped ? ' is-flipped' : ''}${reduced ? ' is-reduced' : ''}`}
        aria-pressed={flipped}
        aria-label={`${t(result.level.name)}。${t(ui.flipCard)}`}
        onClick={() => setFlipped((v) => !v)}
      >
        <span className="obs-card__inner">
          <img src={faces.front} alt="" className="obs-card__face obs-card__face--front" />
          <img src={faces.back} alt="" className="obs-card__face obs-card__face--back" />
        </span>
      </button>
      <p className="obs-card__hint">
        <Bi text={ui.flipCard} tone="compact" align="center" />
      </p>

      <div className="quiz__nav">
        <button type="button" className="quiz-btn" onClick={() => void download()}>
          <Bi text={ui.saveCard} tone="compact" align="center" />
        </button>
        <button type="button" className="quiz-btn" onClick={() => void share()}>
          <Bi text={ui.share} tone="compact" align="center" />
        </button>
        <button type="button" className="quiz-btn quiz-btn--ghost" onClick={() => void copy()}>
          <Bi text={ui.copyLink} tone="compact" align="center" />
        </button>
        <button type="button" className="quiz-btn quiz-btn--ghost" onClick={onRetry}>
          <Bi text={ui.retryQuiz} tone="compact" align="center" />
        </button>
      </div>
      {shareNote && <p role="status">{shareNote}</p>}
      {copyNote && <p role="status">{copyNote}</p>}
      {manualUrl && (
        <p>
          <Bi text={ui.copyManual} />
          <input className="result__url" readOnly value={manualUrl} onFocus={(e) => e.currentTarget.select()} />
        </p>
      )}
      {preview && (
        <figure className="result__preview">
          <p className="result__preview-title">
            <Bi text={ui.previewTitle} tone="compact" />
          </p>
          <img src={preview} alt={t(ui.cardAlt)} />
          <figcaption>
            <Bi text={coarse ? ui.holdSave : ui.rightClickSave} tone="compact" />
          </figcaption>
          <button
            type="button"
            className="quiz-btn quiz-btn--ghost"
            onClick={() => {
              URL.revokeObjectURL(preview)
              setPreview('')
            }}
          >
            <Bi text={ui.closePreview} tone="compact" align="center" />
          </button>
        </figure>
      )}
    </article>
  )
}
