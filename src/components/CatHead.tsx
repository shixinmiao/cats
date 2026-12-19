import { useEffect, useRef } from 'react'
import { mountAvatar, type MountedAvatar } from 'open-bot-avatar/dom'
import { catDefinition } from '../data/catAvatar'
import { useLocale } from '../i18n/locale'
import { ui } from '../i18n/ui'
import './CatHead.css'

// 首屏底部的大黑猫。
// 完全采用 Dominik Scholz · Open Bot Avatar（MIT）官方渲染器与 cat 规格，
// 仅把 color 换成黑色、眼睛用琥珀金（黑猫标志性的发光眼）。
// 渲染器内置：随指针注视与转身、空闲微动、定时眨眼、情绪眼形。
const CAT_BODY = '#1b1b24' // 黑猫
const CAT_EYES = '#e7bd42' // 琥珀金 发光眼

export function CatHead() {
  const host = useRef<HTMLDivElement>(null)
  const avatar = useRef<MountedAvatar | null>(null)
  const { t } = useLocale()
  const label = t(ui.catLabel)

  useEffect(() => {
    if (!host.current) return
    const mounted = mountAvatar(host.current, {
      definition: catDefinition,
      color: CAT_BODY,
      eyeColor: CAT_EYES,
      depth: 6,
      followPointer: true,
      state: 'idle',
      mood: 'neutral',
      label,
    })
    avatar.current = mounted
    return () => {
      mounted.destroy()
      avatar.current = null
    }
  }, [label])

  return (
    <div className="cathead">
      <div className="cathead__frame">
        <div ref={host} className="cathead__avatar" />
      </div>
    </div>
  )
}
