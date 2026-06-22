'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { X, Cookie } from 'lucide-react'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('orebol_cookie_consent')
    if (!consent) {
      setTimeout(() => setVisible(true), 1500)
    }
  }, [])

  const acceptAll = () => {
    localStorage.setItem('orebol_cookie_consent', 'all')
    setVisible(false)
  }

  const acceptNecessary = () => {
    localStorage.setItem('orebol_cookie_consent', 'necessary')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 bg-white border-t-2 border-[#003399] shadow-2xl">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Cookie size={24} className="text-[#003399] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-gray-700">
              <strong>Este sitio utiliza cookies</strong> para mejorar tu experiencia de navegación y analizar el tráfico.
              Puedes aceptar todas las cookies o configurar únicamente las necesarias. Consulta nuestra{' '}
              <Link href="/cookies" className="text-[#003399] underline hover:text-[#0044cc]">
                Política de Cookies
              </Link>{' '}
              para más información.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={acceptNecessary}
            className="text-sm px-4 py-2 border border-gray-300 rounded-lg hover:border-[#003399] hover:text-[#003399] transition-colors"
          >
            Solo necesarias
          </button>
          <button
            onClick={acceptAll}
            className="text-sm px-4 py-2 bg-[#003399] text-white rounded-lg hover:bg-[#0044cc] transition-colors font-medium"
          >
            Aceptar todas
          </button>
          <button
            onClick={acceptNecessary}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
            aria-label="Cerrar"
          >
            <X size={18} className="text-gray-500" />
          </button>
        </div>
      </div>
    </div>
  )
}
