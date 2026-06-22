'use client'

import { MessageCircle } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/data'

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white font-semibold px-4 py-3 rounded-full shadow-lg hover:bg-[#1ebe5d] hover:shadow-xl transition-all duration-300 group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={22} />
      <span className="text-sm hidden sm:inline">WhatsApp</span>
    </a>
  )
}
