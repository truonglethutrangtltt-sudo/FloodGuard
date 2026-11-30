'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const SHARED_KEY = 'vku-26ns-secret'
const ATTACKER_KEY = 'fake-key-123'
const LAST_SEQ = 1041
const NODE_ID = 'node-01'
const TIMESTAMP = 1764489600

type Scenario = 'original' | 'tampered' | 'wrong-key' | 'replay'

const scenarios: { id: Scenario; label: string }[] = [
  { id: 'original', label: 'Bản tin gốc' },
  { id: 'tampered', label: 'Bị sửa trên đường truyền' },
  { id: 'wrong-key', label: 'Kẻ gian dùng sai khóa' },
  { id: 'replay', label: 'Phát lại bản tin cũ' },
]

async function hmacHex(key: string, message: string) {
  const enc = new TextEncoder()
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(key),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, enc.encode(message))
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, '0')).join('')
}

/* So sánh thời gian hằng, giống CRYPTO_memcmp trên ESP32 */
function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

type Result = { sentMac: string; expectedMac: string; receivedPayload: string; seq: number }

export function HmacDemo() {
  const [level, setLevel] = useState(56)
  const [scenario, setScenario] = useState<Scenario>('original')
  const [result, setResult] = useState<Result | null>(null)

  useEffect(() => {
    let cancelled = false
    const seq = scenario === 'replay' ? LAST_SEQ - 3 : LAST_SEQ + 1
    const sentPayload = `${NODE_ID}|${level}|${seq}|${TIMESTAMP}`
    const signingKey = scenario === 'wrong-key' ? ATTACKER_KEY : SHARED_KEY
    const receivedLevel = scenario === 'tampered' ? 5 : level
    const receivedPayload = `${NODE_ID}|${receivedLevel}|${seq}|${TIMESTAMP}`

    Promise.all([hmacHex(signingKey, sentPayload), hmacHex(SHARED_KEY, receivedPayload)]).then(
      ([sentMac, expectedMac]) => {
        if (!cancelled) setResult({ sentMac, expectedMac, receivedPayload, seq })
      },
    )
    return () => {
      cancelled = true
    }
  }, [level, scenario])

  const macOk = result ? constantTimeEqual(result.sentMac, result.expectedMac) : false
  const seqOk = result ? result.seq > LAST_SEQ : false
  const accepted = macOk && seqOk

  return (
    <div className="rounded-2xl border border-white/10 bg-navy p-5 text-white md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-tech">Thử nghiệm trực tiếp</p>
          <h3 className="mt-2 text-xl font-bold">Tính HMAC-SHA256 ngay trên trình duyệt</h3>
        </div>
        <label className="flex flex-col gap-2 text-sm text-slate-300 md:w-64">
          <span>
            Mực nước đo được: <span className="font-mono font-semibold text-white">{level} cm</span>
          </span>
          <input
            type="range"
            min={0}
            max={150}
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
            className="accent-tech"
          />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="sr-only">Chọn kịch bản tấn công</legend>
        <div className="flex flex-wrap gap-2">
          {scenarios.map((s) => (
            <label
              key={s.id}
              className={cn(
                'cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-tech',
                scenario === s.id
                  ? 'border-tech bg-tech text-white'
                  : 'border-white/15 text-slate-300 hover:border-white/40',
              )}
            >
              <input
                type="radio"
                name="scenario"
                value={s.id}
                checked={scenario === s.id}
                onChange={() => setScenario(s.id)}
                className="sr-only"
              />
              {s.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 rounded-xl bg-navy-soft p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Nút gửi phát đi</p>
          <dl className="mt-3 flex flex-col gap-2 font-mono text-xs">
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-slate-400">payload</dt>
              <dd className="break-all">{`${NODE_ID}|${level}|${result?.seq ?? '…'}|${TIMESTAMP}`}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-slate-400">hmac</dt>
              <dd className="break-all text-amber-300">{result?.sentMac ?? '…'}</dd>
            </div>
          </dl>
        </div>
        <div className="min-w-0 rounded-xl bg-navy-soft p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Nút nhận tính lại</p>
          <dl className="mt-3 flex flex-col gap-2 font-mono text-xs">
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-slate-400">payload</dt>
              <dd className={cn('break-all', scenario === 'tampered' && 'text-danger')}>
                {result?.receivedPayload ?? '…'}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-slate-400">hmac</dt>
              <dd className={cn('break-all', macOk ? 'text-safe' : 'text-danger')}>{result?.expectedMac ?? '…'}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <Check ok={macOk} label="Chữ ký khớp" />
        <Check ok={seqOk} label={`seq > ${LAST_SEQ} (chống phát lại)`} />
        <div
          className={cn(
            'flex items-center justify-center rounded-xl px-4 py-3 text-sm font-bold',
            accepted ? 'bg-safe text-white' : 'bg-danger text-white',
          )}
        >
          {accepted ? 'CHẤP NHẬN · Kích hoạt cảnh báo' : 'TỪ CHỐI · Bỏ qua bản tin'}
        </div>
      </div>
    </div>
  )
}

function Check({ ok, label }: { ok: boolean; label: string }) {
  const Icon = ok ? CheckCircle2 : XCircle
  return (
    <div className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm">
      <Icon className={cn('size-4 shrink-0', ok ? 'text-safe' : 'text-danger')} aria-hidden="true" />
      <span className="text-slate-200">{label}</span>
      <span className="sr-only">{ok ? 'đạt' : 'không đạt'}</span>
    </div>
  )
}
