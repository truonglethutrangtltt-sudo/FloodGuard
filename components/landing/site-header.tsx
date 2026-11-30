'use client'

import { useState } from 'react'
import { Menu, ShieldAlert, X } from 'lucide-react'
import { NAV_ITEMS, WOKWI_URL } from '@/lib/site'

/* HEADER: thanh điều hướng cố định, có menu thu gọn trên điện thoại */
export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <a href="#top" className="flex items-center gap-2 text-white">
          <span className="flex size-8 items-center justify-center rounded-lg bg-danger">
            <ShieldAlert className="size-4.5" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold leading-tight">
            FloodGuard <span className="font-mono text-xs text-slate-400">VKU·26NS</span>
          </span>
        </a>

        <nav aria-label="Điều hướng chính" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-slate-300 transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={WOKWI_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-lg bg-tech px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 md:inline-flex"
        >
          Mô phỏng Wokwi
        </a>

        <button
          type="button"
          className="rounded-md p-2 text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="sr-only">{open ? 'Đóng menu' : 'Mở menu'}</span>
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Điều hướng di động" className="border-t border-white/10 bg-navy md:hidden">
          <ul className="flex flex-col px-4 py-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm text-slate-200 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
