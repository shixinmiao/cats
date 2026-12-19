// ============================================================
// 本地合成音频引擎
// 全程由用户显式开启；同一时间只保留一个主要声源；
// 关闭声音、切后台即停；初始化失败由调用方降级。
// ============================================================

type StopFn = () => void

export class AudioEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private current: StopFn | null = null
  public available = true

  /** 用户明确开启后才创建 / 恢复 AudioContext。 */
  async enable(): Promise<boolean> {
    try {
      if (!this.ctx) {
        const Ctor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext
        if (!Ctor) {
          this.available = false
          return false
        }
        this.ctx = new Ctor()
        this.master = this.ctx.createGain()
        this.master.gain.value = 0.9
        this.master.connect(this.ctx.destination)
      }
      if (this.ctx.state === 'suspended') await this.ctx.resume()
      return true
    } catch {
      this.available = false
      return false
    }
  }

  /** 关闭声音：停掉当前声源并挂起上下文。 */
  async disable(): Promise<void> {
    this.stop()
    try {
      if (this.ctx && this.ctx.state === 'running') await this.ctx.suspend()
    } catch {
      /* 忽略 */
    }
  }

  /** 停掉当前主要声源。 */
  stop(): void {
    if (this.current) {
      try {
        this.current()
      } catch {
        /* 忽略 */
      }
      this.current = null
    }
  }

  private now(): number {
    return this.ctx ? this.ctx.currentTime : 0
  }

  // ---------- 翻纸：低通噪声短促冲击 ----------
  playPaper(): void {
    if (!this.ctx || !this.master) return
    this.stop()
    const ctx = this.ctx
    const dur = 0.45
    const buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length
      // 前段沙沙、尾段衰减
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 1.8)
    }
    const src = ctx.createBufferSource()
    src.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 2600
    const gain = ctx.createGain()
    gain.gain.value = 0.0
    gain.gain.linearRampToValueAtTime(0.35, this.now() + 0.03)
    gain.gain.linearRampToValueAtTime(0.0, this.now() + dur)
    src.connect(filter).connect(gain).connect(this.master)
    src.start()
    src.stop(this.now() + dur)
    this.current = () => {
      try {
        src.stop()
      } catch {
        /* 已停止 */
      }
    }
  }

  // ---------- 短呼噜：约 27Hz 脉冲调制柔和泛音 + 滤波噪声 ----------
  playPurr(duration = 0.6): void {
    if (!this.ctx || !this.master) return
    this.stop()
    const ctx = this.ctx
    const t0 = this.now()
    const out = ctx.createGain()
    out.gain.value = 0
    out.gain.linearRampToValueAtTime(0.28, t0 + 0.08)
    out.gain.setValueAtTime(0.28, t0 + duration - 0.1)
    out.gain.linearRampToValueAtTime(0, t0 + duration)
    out.connect(this.master)

    // 柔和可听泛音
    const osc = ctx.createOscillator()
    osc.type = 'sawtooth'
    osc.frequency.value = 55
    const toneFilter = ctx.createBiquadFilter()
    toneFilter.type = 'lowpass'
    toneFilter.frequency.value = 480

    // 滤波噪声
    const nbuf = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate)
    const nd = nbuf.getChannelData(0)
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1
    const noise = ctx.createBufferSource()
    noise.buffer = nbuf
    const noiseFilter = ctx.createBiquadFilter()
    noiseFilter.type = 'bandpass'
    noiseFilter.frequency.value = 220

    // 约 27Hz 的幅度调制（LFO）
    const lfo = ctx.createOscillator()
    lfo.type = 'sine'
    lfo.frequency.value = 27
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.5
    const modBase = ctx.createGain()
    modBase.gain.value = 0.5
    lfo.connect(lfoGain).connect(modBase.gain)

    osc.connect(toneFilter).connect(modBase)
    noise.connect(noiseFilter).connect(modBase)
    modBase.connect(out)

    osc.start(t0)
    noise.start(t0)
    lfo.start(t0)
    osc.stop(t0 + duration)
    noise.stop(t0 + duration)
    lfo.stop(t0 + duration)

    this.current = () => {
      try {
        osc.stop()
        noise.stop()
        lfo.stop()
      } catch {
        /* 已停止 */
      }
    }
  }
}

// 单例
export const audioEngine = new AudioEngine()
