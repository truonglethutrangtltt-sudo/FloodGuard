import { ShieldAlert } from 'lucide-react'

/* FOOTER: thông tin bản quyền đề tài */
export function SiteFooter() {
  return (
    <footer className="bg-navy py-10 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-sm md:flex-row md:px-6 md:text-left">
        <div className="flex items-center gap-2 text-white">
          <ShieldAlert className="size-5 text-danger" aria-hidden="true" />
          <span className="font-semibold">Hệ Thống Cảnh Báo Thiên Tai Có Xác Thực</span>
        </div>
        <p>© 2026 VKU - Khoa Kỹ thuật Máy tính và Điện tử.</p>
      </div>
    </footer>
  )
}
