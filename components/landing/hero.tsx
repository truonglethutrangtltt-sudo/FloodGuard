import { FileDown, PlayCircle, ShieldCheck, WifiOff, Waves } from 'lucide-react'
import { REPORT_PDF_URL, WOKWI_URL } from '@/lib/site'

/* HERO SECTION: tiêu đề, khẩu hiệu, CTA và bảng điều khiển minh họa */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Lưới nền trang trí */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-danger opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-danger" />
            </span>
            Đề tài nghiên cứu khoa học · VKU · Khoa KTMT & Điện tử
          </p>

          <h1 className="mt-6 text-balance text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            Hệ Thống Cảnh Báo Thiên Tai <span className="text-tech">Độc Lập</span> &{' '}
            <span className="text-tech">Bảo Mật</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-300">
            Cảnh báo chính xác — Xác thực chống giả mạo — Hoạt động bền bỉ khi mất Internet.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={WOKWI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-tech px-6 py-3 font-semibold text-white shadow-lg shadow-tech/25 transition-transform hover:-translate-y-0.5"
            >
              <PlayCircle className="size-5" aria-hidden="true" />
              Xem Mô Phỏng Wokwi
            </a>
            <a
              href={REPORT_PDF_URL}
              download
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              <FileDown className="size-5" aria-hidden="true" />
              Tải Báo Cáo PDF
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <Waves className="size-4 text-tech" aria-hidden="true" /> ESP32 + HC-SR04
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-safe" aria-hidden="true" /> HMAC-SHA256
            </li>
            <li className="flex items-center gap-2">
              <WifiOff className="size-4 text-warning" aria-hidden="true" /> ESP-NOW / LoRa
            </li>
          </ul>
        </div>

        <ConsoleCard />
      </div>
    </section>
  )
}

/* Thẻ "bảng điều khiển" minh họa một bản tin đã ký */
function ConsoleCard() {
  return (
    <div className="min-w-0 rounded-2xl border border-white/10 bg-navy-soft p-5 shadow-2xl md:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-danger" />
          <span className="size-2.5 rounded-full bg-warning" />
          <span className="size-2.5 rounded-full bg-safe" />
        </div>
        <span className="font-mono text-xs text-slate-400">node-01 · offline mode</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/5 p-4">
          <p className="text-xs text-slate-400">Mực nước dâng</p>
          <p className="mt-1 font-mono text-3xl font-bold text-warning">
            56<span className="text-base text-slate-400"> cm</span>
          </p>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <p className="text-xs text-slate-400">Trạng thái</p>
          <p className="mt-2 inline-flex items-center gap-2 rounded-md bg-warning/15 px-2 py-1 text-sm font-semibold text-warning">
            <span className="size-2 rounded-full bg-warning" /> CHÚ Ý
          </p>
        </div>
      </div>

      <pre className="mt-4 overflow-x-auto rounded-xl bg-black/30 p-4 font-mono text-xs leading-relaxed text-slate-300">
        <code>
          {`{ "id": "node-01", "level": 56, "seq": 1042,
  "ts": 1764489600,
  "hmac": "9f2c…a71e" }`}
        </code>
      </pre>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-safe/30 bg-safe/10 px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-medium text-safe">
          <ShieldCheck className="size-4" aria-hidden="true" /> Chữ ký hợp lệ
        </span>
        <span className="font-mono text-xs text-slate-400">via ESP-NOW</span>
      </div>
    </div>
  )
}
