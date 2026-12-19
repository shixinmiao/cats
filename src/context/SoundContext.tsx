import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { audioEngine } from '../audio/AudioEngine'

interface SoundState {
  enabled: boolean
  available: boolean
  toggle: () => void
  /** 由某处交互显式开启声音（如首次点“试听”）。返回是否可用。 */
  enable: () => Promise<boolean>
  playPaper: () => void
  playPurr: (d?: number) => void
  stop: () => void
}

const SoundCtx = createContext<SoundState | null>(null)

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false)
  const [available, setAvailable] = useState(true)
  const enabledRef = useRef(false)

  const setOn = useCallback(async () => {
    const ok = await audioEngine.enable()
    setAvailable(audioEngine.available)
    if (ok) {
      enabledRef.current = true
      setEnabled(true)
    }
  }, [])

  const setOff = useCallback(async () => {
    enabledRef.current = false
    setEnabled(false)
    await audioEngine.disable()
  }, [])

  const toggle = useCallback(() => {
    if (enabledRef.current) void setOff()
    else void setOn()
  }, [setOn, setOff])

  const enable = useCallback(async () => {
    if (!enabledRef.current) await setOn()
    return audioEngine.available && enabledRef.current
  }, [setOn])

  // 切到后台即停，返回页面不自动续播。
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) audioEngine.stop()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const playPaper = useCallback(() => {
    if (enabledRef.current) audioEngine.playPaper()
  }, [])
  const playPurr = useCallback((d?: number) => {
    if (enabledRef.current) audioEngine.playPurr(d)
  }, [])
  const stop = useCallback(() => audioEngine.stop(), [])

  return (
    <SoundCtx.Provider
      value={{ enabled, available, toggle, enable, playPaper, playPurr, stop }}
    >
      {children}
    </SoundCtx.Provider>
  )
}

export function useSound(): SoundState {
  const ctx = useContext(SoundCtx)
  if (!ctx) throw new Error('useSound 必须在 SoundProvider 内使用')
  return ctx
}
