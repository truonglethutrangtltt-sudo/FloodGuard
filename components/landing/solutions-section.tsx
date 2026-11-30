import { KeyRound, Radar, RadioTower } from 'lucide-react'
import { SectionHeading } from './section-heading'

const solutions = [
  {
    icon: Radar,
    title: 'Đo mực nước thông minh',
    body: 'Cảm biến siêu âm HC-SR04 kết hợp vi điều khiển ESP32 đo khoảng cách và tính mực nước dâng theo thời gian thực.',
    tags: ['HC-SR04', 'ESP32', 'Real-time'],
  },
  {
    icon: KeyRound,
    title: 'Mã xác thực HMAC-SHA256',
    body: 'Ký mật mã vào bản tin gửi đi; thiết bị nhận chỉ phát cảnh báo khi bản tin toàn vẹn và đúng nguồn — chống tin giả, chống phát lại.',
    tags: ['HMAC-SHA256', 'Anti-replay', 'Integrity'],
  },
  {
    icon: RadioTower,
    title: 'Truyền tin không cần Internet',
    body: 'Giao thức vô tuyến trực tiếp ESP-NOW và sóng tầm xa LoRa giúp liên lạc độc lập với mạng viễn thông.',
    tags: ['ESP-NOW', 'LoRa', 'Offline'],
  },
]

/* PHẦN 2: Giải pháp cốt lõi — 3 thẻ */
export function SolutionsSection() {
  return (
    <section id="giai-phap" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="02 · Giải pháp cốt lõi"
          title="Ba trụ cột của hệ thống"
          description="Kết hợp đo lường chính xác, mật mã học và truyền thông vô tuyến độc lập để tạo nên một chuỗi cảnh báo đáng tin cậy."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {solutions.map((s, i) => (
            <article
              key={s.title}
              className="group flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg md:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-tech transition-colors group-hover:bg-tech group-hover:text-white">
                  <s.icon className="size-6" aria-hidden="true" />
                </span>
                <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{s.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li key={t} className="rounded-md bg-secondary px-2 py-1 font-mono text-xs text-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
