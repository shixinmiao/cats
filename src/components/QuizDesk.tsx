import { useEffect, useRef, useState } from 'react'
import { copy } from '../copy'
import { questions, quizIntro, settle, optionById, type QuizOption, type QuizResult } from '../data/quiz'
import { catDefinition } from '../data/catAvatar'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import { joinBi, type Lang } from '../i18n/text'
import { Bi } from './Bi'
import { clearQuiz, loadQuiz, saveQuiz, type QuizPhase } from '../quiz/session'
import { renderObservationPng, shareLink } from '../quiz/exportPng'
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
              <span className="scene__time">{question.time}</span>
              <Bi text={question.scene} tone="display" />
            </h3>
            <SceneArt questionId={question.id} option={chosen} />
            {chosen && (
              <p className="scene__receipt" role="status">
                <Bi text={joinBi([chosen.visual, chosen.receipt], copy.quiz.sceneJoin)} />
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

function SceneArt({ questionId, option }: { questionId: string; option?: QuizOption }) {
  const id = option?.id ?? ''
  return (
    <div className={`scene-art scene-art--${questionId} scene-art--${id || 'none'}`} aria-hidden="true">
      {questionId === 'q1' && (
        <>
          <i className="art-sweater" />
          <i className="art-hanger" />
          <i className="art-clock" />
        </>
      )}
      {questionId === 'q2' && (
        <>
          <i className="art-frame" />
          <i className="art-badge" />
        </>
      )}
      {questionId === 'q3' && (
        <>
          <i className="art-box" />
          <i className="art-tag" />
        </>
      )}
      {questionId === 'q4' && (
        <>
          <i className="art-cup" />
          <i className="art-dish" />
        </>
      )}
      {questionId === 'q5' && (
        <>
          <i className="art-mail" />
          <i className="art-arc" />
          <i className="art-diary" />
        </>
      )}
      <CatMark />
    </div>
  )
}

function CatMark() {
  return (
    <svg className="art-cat" viewBox="10 8 82 82">
      <path d={catDefinition.body.path} fill="#27387f" />
    </svg>
  )
}

function ResultView({
  result,
  onRetry,
}: {
  result: QuizResult
  onRetry: () => void
}) {
  const [blob, setBlob] = useState<Blob | null>(null)
  const [busy, setBusy] = useState(true)
  const [failed, setFailed] = useState(false)
  const [preview, setPreview] = useState('')
  const [copyNote, setCopyNote] = useState('')
  const [manualUrl, setManualUrl] = useState('')
  const { lang, t } = useLocale()
  const seq = useRef(0)

  const make = async (language: Lang) => {
    const token = ++seq.current
    setBusy(true)
    setFailed(false)
    try {
      const next = await renderObservationPng(result, language)
      if (token === seq.current) setBlob(next)
    } catch {
      if (token === seq.current) setFailed(true)
    } finally {
      if (token === seq.current) setBusy(false)
    }
  }

  useEffect(() => {
    void make(lang)
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
    // 进入结果时预生成，便于同一次点击里分享；切换语言后重绘卡片
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result.optionId, result.total, lang])

  const download = () => {
    if (!blob) return
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'cats-observation.png'
    a.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1500)
  }

  const share = async () => {
    if (!blob) return
    const file = new File([blob], 'cats-observation.png', { type: 'image/png' })
    const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean }
    if (nav.canShare?.({ files: [file] }) && navigator.share) {
      try {
        await navigator.share({ files: [file], title: t(result.level.name) })
        return
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
      }
    }
    const url = URL.createObjectURL(blob)
    setPreview((old) => {
      if (old) URL.revokeObjectURL(old)
      return url
    })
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
      <div className="result__card">
        <p className="result__kicker en">
          CATS · <Bi text={ui.observationRecord} tone="compact" row />
        </p>
        <h3 id="quiz-heading" tabIndex={-1} className="result__name">
          <Bi text={result.level.name} tone="display" />
        </h3>
        <p className="result__index">
          <strong>{result.index}/100</strong>
          <Bi text={ui.indexLabel} tone="compact" row />
        </p>
        <ResultArt variant={result.level.variant} />
        <p className="result__body">
          <Bi text={result.level.body} />
        </p>
        <p className="result__ev-label">
          <Bi text={ui.evidenceLabel} tone="compact" />
        </p>
        <p className="result__ev">
          <Bi text={result.evidence} />
        </p>
        <p className="result__sign">
          <Bi text={ui.recorder} tone="compact" />
        </p>
        <p className="result__fine">
          <Bi text={ui.amusement} tone="compact" />
        </p>
      </div>

      <div className="quiz__nav">
        <button type="button" className="quiz-btn" onClick={download} disabled={!blob || busy}>
          <Bi text={busy ? ui.makingCard : ui.saveCard} tone="compact" align="center" />
        </button>
        <button type="button" className="quiz-btn" onClick={() => void share()} disabled={!blob || busy}>
          <Bi text={ui.share} tone="compact" align="center" />
        </button>
        <button type="button" className="quiz-btn quiz-btn--ghost" onClick={() => void copy()}>
          <Bi text={ui.copyLink} tone="compact" align="center" />
        </button>
        <button type="button" className="quiz-btn quiz-btn--ghost" onClick={onRetry}>
          <Bi text={ui.retryQuiz} tone="compact" align="center" />
        </button>
      </div>
      {failed && (
        <p role="status">
          <Bi text={ui.cardFailed} />
          <button type="button" className="quiz-btn" onClick={() => void make(lang)}>
            <Bi text={ui.retry} tone="compact" align="center" />
          </button>
        </p>
      )}
      {copyNote && <p role="status">{copyNote}</p>}
      {manualUrl && (
        <p>
          <Bi text={ui.copyManual} />
          <input className="result__url" readOnly value={manualUrl} onFocus={(e) => e.currentTarget.select()} />
        </p>
      )}
      {preview && (
        <figure className="result__preview">
          <img src={preview} alt={t(ui.cardAlt)} />
          <figcaption>
            <Bi text={ui.holdSave} tone="compact" />
          </figcaption>
        </figure>
      )}
    </article>
  )
}

function ResultArt({ variant }: { variant: QuizResult['level']['variant'] }) {
  return (
    <div className={`result-art result-art--${variant}`} aria-hidden="true">
      {variant === 'ears' && <i className="result-box" />}
      {variant === 'paw' && <i className="result-sill" />}
      {variant === 'chair' && <i className="result-chair" />}
      {variant === 'spoon' && <i className="result-spoon" />}
      {variant === 'stamp' && <i className="result-stamp">{copy.stamp}</i>}
      <svg viewBox="10 8 82 82" className="result-cat">
        <path d={catDefinition.body.path} fill="#27387f" />
      </svg>
    </div>
  )
}
