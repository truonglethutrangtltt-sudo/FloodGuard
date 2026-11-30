import { Check, Minus, X } from 'lucide-react'
import { SectionHeading } from './section-heading'

type Support = 'yes' | 'no' | 'partial'

const products = ['Đề tài VKU', 'EZVIZ', 'Aqara', 'TP-Link']

const features: { name: string; values: Support[] }[] = [
  { name: 'Ký xác thực thông điệp (HMAC)', values: ['yes', 'no', 'no', 'no'] },
  { name: 'Chống phát lại (anti-replay)', values: ['yes', 'no', 'no', 'no'] },
  { name: 'Hoạt động hoàn toàn offline', values: ['yes', 'no', 'partial', 'no'] },
  { name: 'Truyền tầm xa (LoRa)', values: ['yes', 'no', 'no', 'no'] },
  { name: 'Đo mực nước theo thời gian thực', values: ['yes', 'partial', 'partial', 'partial'] },
  { name: 'Mã nguồn mở, dễ nhân rộng', values: ['yes', 'no', 'no', 'no'] },
]

const costs = [
  { part: 'Vi điều khiển ESP32', price: 8.09 },
  { part: 'Cảm biến siêu âm HC-SR04', price: 3.5 },
]

function SupportIcon({ value }: { value: Support }) {
  if (value === 'yes')
    return (
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-safe/15 text-safe">
        <Check className="size-4" aria-hidden="true" />
        <span className="sr-only">Có</span>
      </span>
    )
  if (value === 'partial')
    return (
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-warning/20 text-[oklch(0.5_0.12_70)]">
        <Minus className="size-4" aria-hidden="true" />
        <span className="sr-only">Một phần</span>
      </span>
    )
  return (
    <span className="inline-flex size-7 items-center justify-center rounded-full bg-danger/10 text-danger">
      <X className="size-4" aria-hidden="true" />
      <span className="sr-only">Không</span>
    </span>
  )
}

/* PHẦN 4: Điểm khác biệt & tính khả thi */
export function ComparisonSection() {
  const total = costs.reduce((sum, c) => sum + c.price, 0)

  return (
    <section id="so-sanh" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="04 - khác biệt & khả thi"
          title="So với thiết bị thương mại hiện có"
          description="Điểm khác biệt cốt lõi: mọi bản tin đều được ký xác thực và hệ thống vận hành hoàn toàn không cần Internet."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="min-w-0 overflow-x-auto rounded-2xl border bg-card shadow-sm">
            <table className="w-full min-w-[560px] text-sm">
              <caption className="sr-only">Bảng so sánh tính năng với thiết bị thương mại</caption>
              <thead>
                <tr className="border-b">
                  <th scope="col" className="px-5 py-4 text-left font-semibold">
                    Tính năng
                  </th>
                  {products.map((p, i) => (
                    <th
                      key={p}
                      scope="col"
                      className={`px-3 py-4 text-center font-semibold ${i === 0 ? 'bg-navy text-white' : ''}`}
                    >
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((f) => (
                  <tr key={f.name} className="border-b last:border-0">
                    <th scope="row" className="px-5 py-3.5 text-left font-normal text-foreground">
                      {f.name}
                    </th>
                    {f.values.map((v, i) => (
                      <td key={i} className={`px-3 py-3.5 text-center ${i === 0 ? 'bg-navy/[0.04]' : ''}`}>
                        <SupportIcon value={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col rounded-2xl bg-navy p-6 text-white md:p-8">
            <h3 className="text-lg font-semibold">Chi phí tối ưu</h3>
            <p className="mt-2 text-sm text-slate-300">Linh kiện chính cho mỗi nút cảm biến.</p>
            <ul className="mt-6 flex flex-col gap-3">
              {costs.map((c) => (
                <li key={c.part} className="flex items-center justify-between border-b border-white/10 pb-3 text-sm">
                  <span className="text-slate-200">{c.part}</span>
                  <span className="font-mono">~${c.price.toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <p className="text-sm text-slate-400">Tổng chi phí / nút</p>
              <p className="font-mono text-5xl font-bold text-safe">
                ~${total.toFixed(1)}
                <span className="ml-1 text-base text-slate-400">USD</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Dễ dàng triển khai, nhân rộng ở quy mô mô hình học tập.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
