import { SectionHeading } from './section-heading'
import { HmacDemo } from './hmac-demo'

const senderSteps = [
  'Đọc mực nước từ HC-SR04, tăng bộ đếm seq.',
  'Ghép payload = id | level | seq | timestamp.',
  'Tính MAC = HMAC-SHA256(K, payload) với khóa bí mật K dùng chung.',
  'Gửi gói {payload, MAC} qua ESP-NOW / LoRa.',
]

const receiverSteps = [
  'Nhận gói, tách payload và MAC.',
  'Tự tính lại MAC′ = HMAC-SHA256(K, payload).',
  'So sánh MAC′ với MAC bằng phép so sánh thời gian hằng.',
  'Kiểm tra seq lớn hơn seq cuối cùng đã nhận để chống phát lại.',
  'Chỉ khi cả hai đều đạt mới kích hoạt còi và đèn.',
]

const codeSample = `bool verify(const Packet& p) {
  uint8_t mac[32];
  HMAC(EVP_sha256(), KEY, KEY_LEN,
       p.payload, p.len, mac, nullptr);

  if (CRYPTO_memcmp(mac, p.mac, 32) != 0)
    return false;          // sai chữ ký
  if (p.seq <= lastSeq)
    return false;          // bản tin cũ
  lastSeq = p.seq;
  return true;             // hợp lệ
}`

/* PHẦN 3.1: Thuật toán xác thực HMAC-SHA256 */
export function HmacSection() {
  return (
    <section id="xac-thuc" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="03.1 · Thuật toán xác thực"
          title="HMAC-SHA256: chữ ký số cho từng bản tin cảnh báo"
          description="Chỉ thiết bị giữ đúng khóa bí mật mới tạo được chữ ký hợp lệ. Bất kỳ thay đổi nào trên bản tin, dù chỉ một bit, đều khiến chữ ký sai hoàn toàn."
        />

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-border bg-card p-6 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Công thức (RFC 2104)</p>
          <p className="mt-3 overflow-x-auto font-mono text-sm text-foreground md:text-base">
            {'HMAC(K, m) = H( (K′ ⊕ opad) ‖ H( (K′ ⊕ ipad) ‖ m ) )'}
          </p>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
            H là SHA-256, K′ là khóa đã chuẩn hóa về 64 byte, ipad = 0x36 và opad = 0x5c lặp lại. Băm hai lớp giúp
            chống tấn công mở rộng độ dài mà phép băm đơn thuần mắc phải.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <StepList title="Nút gửi: ký bản tin" steps={senderSteps} accent="bg-tech" />
          <StepList title="Nút nhận: xác minh bản tin" steps={receiverSteps} accent="bg-safe" />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="min-w-0 rounded-2xl bg-navy p-5 md:p-6">
            <p className="font-mono text-xs text-slate-400">receiver.cpp</p>
            <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200 md:text-sm">
              <code>{codeSample}</code>
            </pre>
          </div>
          <div className="min-w-0">
            <HmacDemo />
          </div>
        </div>
      </div>
    </section>
  )
}

function StepList({ title, steps, accent }: { title: string; steps: string[]; accent: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <ol className="mt-4 flex flex-col gap-3">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
            <span
              className={`flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold text-white ${accent}`}
            >
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
