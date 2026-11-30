import { MessageSquareWarning, UnplugIcon } from 'lucide-react'
import { SectionHeading } from './section-heading'

const challenges = [
  {
    icon: MessageSquareWarning,
    title: 'Tin giả & Tin thất thiệt',
    body: 'Các thông tin vỡ đập giả mạo lan truyền nhanh trên mạng xã hội, gây hoang mang dư luận và cản trở công tác ứng phó.',
    accent: 'bg-danger/10 text-danger',
  },
  {
    icon: UnplugIcon,
    title: 'Gián đoạn hạ tầng',
    body: 'Điện lưới bị cắt, trạm viễn thông mất sóng và Internet đứt gãy — đúng vào lúc bão lũ cần thông tin nhất.',
    accent: 'bg-warning/15 text-[oklch(0.55_0.14_70)]',
  },
]

const stats = [
  { value: '108+', label: 'Thiệt hại do bão lũ được ghi nhận', color: 'text-danger' },
  { value: '52+', label: 'Tài khoản đăng tin giả bị xử lý', color: 'text-warning' },
  { value: '1900+', label: 'Thiết bị dự phòng viễn thông được huy động', color: 'text-tech' },
]

/* PHẦN 1: Bối cảnh & đặt vấn đề */
export function ProblemSection() {
  return (
    <section id="van-de" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="01 - Đặt vấn đề"
          title="Hai thách thức lớn trong mùa mưa lũ miền Trung"
          description="Khi thiên tai xảy ra, người dân cần thông tin cảnh báo vừa kịp thời vừa đáng tin cậy — nhưng cả hai điều đó đều đang bị đe dọa."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {challenges.map((c) => (
            <article key={c.title} className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
              <span className={`flex size-12 items-center justify-center rounded-xl ${c.accent}`}>
                <c.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{c.body}</p>
            </article>
          ))}
        </div>

        <dl className="mt-6 grid gap-6 rounded-2xl bg-navy p-6 text-center sm:grid-cols-3 md:p-10">
          {stats.map((s) => (
            <div key={s.value} className="flex flex-col-reverse gap-2">
              <dt className="text-sm text-slate-300">{s.label}</dt>
              <dd className={`font-mono text-4xl font-bold md:text-5xl ${s.color}`}>
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
