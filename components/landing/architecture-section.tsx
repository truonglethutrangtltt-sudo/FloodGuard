import { BellRing, CheckCircle2, ChevronRight, Cpu, Radar, RadioTower, ShieldCheck, XCircle } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { LevelSimulator } from './level-simulator'

const flow = [
  { icon: Radar, title: 'Cảm biến HC-SR04', note: 'Đo khoảng cách' },
  { icon: Cpu, title: 'ESP32 Nút Gửi', note: 'Ký HMAC' },
  { icon: RadioTower, title: 'ESP-NOW / LoRa', note: 'Truyền offline' },
  { icon: ShieldCheck, title: 'ESP32 Nút Nhận', note: 'Kiểm tra chữ ký' },
  { icon: BellRing, title: 'Còi / Đèn', note: 'Kích hoạt cảnh báo' },
]

const tests = [
  { input: 'Bản tin gốc', result: 'Chấp nhận', ok: true },
  { input: 'Bản tin bị sửa đổi', result: 'Từ chối', ok: false },
  { input: 'Sai khóa bí mật', result: 'Từ chối', ok: false },
]

/* PHẦN 3: Kiến trúc hệ thống & ba mức cảnh báo */
export function ArchitectureSection() {
  return (
    <section id="kien-truc" className="bg-navy py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          tone="dark"
          eyebrow="03 · Kiến trúc hệ thống"
          title="Luồng dữ liệu từ cảm biến đến còi báo động"
          description="Mỗi bản tin đều được ký ở nút gửi và xác minh ở nút nhận trước khi kích hoạt cảnh báo."
        />

        {/* Sơ đồ luồng: ngang trên desktop, dọc trên mobile */}
        <ol className="mt-12 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
          {flow.map((step, i) => (
            <li key={step.title} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
              <div className="flex w-full items-center gap-4 rounded-xl border border-white/10 bg-navy-soft p-4 lg:flex-col lg:text-center">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-tech/15 text-tech">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{step.title}</p>
                  <p className="font-mono text-xs text-slate-400">{step.note}</p>
                </div>
              </div>
              {i < flow.length - 1 ? (
                <ChevronRight
                  className="size-5 shrink-0 rotate-90 text-tech lg:rotate-0"
                  aria-hidden="true"
                />
              ) : null}
            </li>
          ))}
        </ol>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          <LevelSimulator />

          <div className="rounded-2xl border border-white/10 bg-navy-soft p-6 md:p-8">
            <h3 className="text-lg font-semibold text-white">Kết quả thử nghiệm</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Mô phỏng thành công trên nền tảng Wokwi; mã HMAC biên dịch và kiểm thử bằng C++ OpenSSL.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {tests.map((t) => (
                <li
                  key={t.input}
                  className="flex items-center justify-between gap-3 rounded-xl bg-black/20 px-4 py-3"
                >
                  <span className="text-sm text-slate-200">{t.input}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ${
                      t.ok ? 'bg-safe/15 text-safe' : 'bg-danger/15 text-danger'
                    }`}
                  >
                    {t.ok ? (
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="size-3.5" aria-hidden="true" />
                    )}
                    {t.result}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
