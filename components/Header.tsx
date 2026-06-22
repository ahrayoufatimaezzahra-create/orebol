'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Phone, Menu, X, ChevronDown } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/data'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Inicio', href: '/' },
  {
    label: 'Productos',
    href: '/productos',
    children: [
      { label: 'Maquinaria de Hostelería', href: '/productos/maquinaria-hosteleria' },
      { label: 'Cocinas Industriales', href: '/productos/cocinas-industriales' },
      { label: 'Equipos de Frío', href: '/productos/equipos-frio' },
      { label: 'Balanzas y Básculas', href: '/productos/balanzas-basculas' },
      { label: 'Registradoras y TPV', href: '/productos/registradoras-tpv' },
      { label: 'Estanterías y Mobiliario', href: '/productos/estanterias-mobiliario' },
      { label: 'Pequeño Electrodoméstico', href: '/productos/pequeno-electrodomestico' },
      { label: 'Repuestos y Reparación', href: '/productos/repuestos-reparacion' },
    ],
  },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Marcas', href: '/marcas' },
  { label: 'Sobre Nosotros', href: '/sobre-nosotros' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contacto', href: '/contacto' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white shadow-md' : 'bg-white shadow-sm'
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" onClick={() => setIsMenuOpen(false)}>
            <div className="flex items-center">
              <span className="text-3xl font-black text-[#003399] tracking-tight group-hover:text-[#0044cc] transition-colors">
                <span className="text-[#E63946]">O</span>rebol
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#003399] rounded-md hover:bg-gray-50 transition-colors">
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={cn('transition-transform', openDropdown === item.label && 'rotate-180')}
                    />
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#003399] hover:text-white transition-colors"
                          onClick={() => setOpenDropdown(null)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#003399] rounded-md hover:bg-gray-50 transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Phone + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-2 text-[#003399] font-semibold hover:text-[#0044cc] transition-colors"
            >
              <Phone size={16} />
              <span className="text-sm">{SITE_CONFIG.phone}</span>
            </a>
            <Link href="/contacto" className="btn-primary text-sm py-2 px-4">
              Solicitar Presupuesto
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Abrir menú"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-white z-40 overflow-y-auto">
          <div className="container-custom py-4 flex flex-col gap-1">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-2 px-4 py-3 bg-[#003399] text-white rounded-lg font-semibold mb-2"
            >
              <Phone size={18} />
              {SITE_CONFIG.phone}
            </a>
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <button
                    className="flex items-center justify-between w-full px-4 py-3 text-gray-800 font-medium hover:bg-gray-50 rounded-lg"
                    onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                  >
                    {item.label}
                    <ChevronDown
                      size={16}
                      className={cn('transition-transform', mobileExpanded === item.label && 'rotate-180')}
                    />
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="ml-4 border-l-2 border-[#003399] pl-3 mb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-3 py-2 text-sm text-gray-700 hover:text-[#003399] rounded-md"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block px-4 py-3 text-gray-800 font-medium hover:bg-gray-50 rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              href="/contacto"
              className="btn-primary mt-4 justify-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Solicitar Presupuesto
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
