'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const LEVELS = [
  {
    key: 'safe',
    name: 'An toàn',
    range: '< 40 cm',
    light: 'Đèn xanh sáng',
    buzzer: 'Còi tắt',
    dot: 'bg-safe',
    ring: 'border-safe/50 bg-safe/10',
    text: 'text-safe',
  },
  {
    key: 'warn',
    name: 'Chú ý',
    range: '40 – 70 cm',
    light: 'Đèn vàng sáng',
    buzzer: 'Còi kêu ngắt quãng',
    dot: 'bg-warning',
    ring: 'border-warning/50 bg-warning/10',
    text: 'text-warning',
  },
  {
    key: 'danger',
    name: 'Nguy hiểm',
    range: '≥ 70 cm',
    light: 'Đèn đỏ sáng',
    buzzer: 'Còi kêu liên tục',
    dot: 'bg-danger',
    ring: 'border-danger/50 bg-danger/10',
    text: 'text-danger',
  },
] as const

function levelIndex(cm: number) {
  if (cm < 40) return 0
  if (cm < 70) return 1
  return 2
}

/* Bảng 3 cấp độ cảnh báo kèm thanh trượt mô phỏng mực nước */
export function LevelSimulator() {
  const [water, setWater] = useState(56)
  const active = levelIndex(water)
  const current = LEVELS[active]

  return (
    <div className="rounded-2xl border border-white/10 bg-navy-soft p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Ba mức cảnh báo</h3>
          <p className="mt-1 text-sm text-slate-300">Kéo thanh trượt để mô phỏng mực nước dâng.</p>
        </div>
        <p className={cn('font-mono text-3xl font-bold', current.text)} aria-live="polite">
          {water}
          <span className="text-base text-slate-400"> cm · {current.name}</span>
        </p>
      </div>

      <label htmlFor="water-level" className="sr-only">
        Mực nước dâng (cm)
      </label>
      <input
        id="water-level"
        type="range"
        min={0}
        max={100}
        value={water}
        onChange={(e) => setWater(Number(e.target.value))}
        className="mt-6 w-full accent-tech"
      />
      <div className="mt-1 flex justify-between font-mono text-xs text-slate-500">
        <span>0</span>
        <span>40</span>
        <span>70</span>
        <span>100 cm</span>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {LEVELS.map((lv, i) => {
          const isActive = i === active
          return (
            <li
              key={lv.key}
              className={cn(
                'rounded-xl border p-4 transition-all',
                isActive ? lv.ring : 'border-white/10 bg-black/20 opacity-60',
              )}
            >
              <div className="flex items-center gap-2">
                <span className="relative flex size-3">
                  {isActive ? (
                    <span className={cn('absolute inline-flex size-full animate-ping rounded-full opacity-75 motion-reduce:hidden', lv.dot)} />
                  ) : null}
                  <span className={cn('relative inline-flex size-3 rounded-full', lv.dot)} />
                </span>
                <span className={cn('font-semibold', lv.text)}>{lv.name}</span>
              </div>
              <p className="mt-2 font-mono text-sm text-white">{lv.range}</p>
              <p className="mt-2 text-xs text-slate-300">{lv.light}</p>
              <p className="text-xs text-slate-300">{lv.buzzer}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
