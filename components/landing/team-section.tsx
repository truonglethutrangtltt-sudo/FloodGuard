import { FlaskConical, GraduationCap, Megaphone, Waypoints } from 'lucide-react'
import { SectionHeading } from './section-heading'

/* Phân công nhiệm vụ — chỉnh sửa theo thực tế của nhóm */
const members = [
  { name: 'Trương Lê Thu Trang', role: 'Trưởng nhóm', task: 'Điều phối dự án, tổng hợp báo cáo' },
  { name: 'Võ Duy Thành', role: 'Thành viên', task: 'Lập trình ESP32 & cảm biến HC-SR04' },
  { name: 'Đoàn Ngọc Thảo Nguyên', role: 'Thành viên', task: 'Thuật toán xác thực HMAC-SHA256' },
  { name: 'Tô Nhật Tài', role: 'Thành viên', task: 'Truyền thông ESP-NOW / LoRa' },
  { name: 'Nguyễn Văn Khánh Quân', role: 'Thành viên', task: 'Mô phỏng Wokwi & kiểm thử' },
]

const future = [
  { icon: Waypoints, title: 'Chữ ký bất đối xứng', body: 'Nâng cấp lên chữ ký số khóa công khai để quản lý khóa an toàn hơn.' },
  { icon: Megaphone, title: 'Loa cảnh báo cộng đồng', body: 'Kết nối hệ thống loa phát thanh tại thôn, xã để lan tỏa cảnh báo.' },
  { icon: FlaskConical, title: 'Thử nghiệm thực địa', body: 'Triển khai thực tế tại các điểm ngập lụt ở miền Trung.' },
]

function initials(name: string) {
  const parts = name.split(' ')
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

/* PHẦN 5: Nhóm thực hiện & hướng phát triển */
export function TeamSection() {
  return (
    <section id="nhom" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="05 · Nhóm thực hiện"
          title="Nhóm 26NS — VKU"
          description="Trường Đại học Công nghệ Thông tin và Truyền thông Việt - Hàn, Khoa Kỹ thuật Máy tính và Điện tử."
        />

        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl bg-navy p-6 text-center text-white sm:flex-row sm:text-left md:p-8">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-tech">
            <GraduationCap className="size-7" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-tech">Giảng viên hướng dẫn</p>
            <p className="mt-1 text-xl font-semibold">ThS. Lê Kim Trọng</p>
          </div>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {members.map((m) => (
            <li key={m.name} className="rounded-2xl border bg-card p-5 shadow-sm">
              <span
                className={`flex size-12 items-center justify-center rounded-full font-semibold ${
                  m.role === 'Trưởng nhóm' ? 'bg-danger text-white' : 'bg-navy text-white'
                }`}
                aria-hidden="true"
              >
                {initials(m.name)}
              </span>
              <p className="mt-4 font-semibold leading-snug">{m.name}</p>
              <p className="mt-1 font-mono text-xs text-primary">{m.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.task}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-16 text-center text-2xl font-bold">Hướng phát triển tiếp theo</h3>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {future.map((f) => (
            <article key={f.title} className="rounded-2xl border bg-card p-6 shadow-sm">
              <f.icon className="size-6 text-primary" aria-hidden="true" />
              <h4 className="mt-4 font-semibold">{f.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
