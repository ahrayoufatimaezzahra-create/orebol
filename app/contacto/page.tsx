import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contacto — Solicitar Presupuesto',
  description:
    'Contacte con Orebol en Jerez de la Frontera. Solicite presupuesto sin compromiso para maquinaria de hostelería, reparaciones o control metrológico. Teléfono: 956 14 14 15.',
}

export default function ContactoPage() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-gray-50 to-white pt-10 pb-12 border-b">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Contacto' }]} />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black text-[#003399] mb-4">Contacto</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Estamos aquí para ayudarle. Contáctenos por teléfono, WhatsApp o mediante el formulario y le
              responderemos a la mayor brevedad posible.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick contact */}
              <div className="card p-6">
                <h2 className="font-bold text-gray-900 mb-4">Contacto directo</h2>
                <div className="space-y-4">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#003399]/5 transition-colors group"
                  >
                    <div className="p-2 bg-[#003399] text-white rounded-lg">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Teléfono</p>
                      <p className="font-bold text-[#003399] group-hover:underline">{SITE_CONFIG.phone}</p>
                    </div>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-50 transition-colors group"
                  >
                    <div className="p-2 bg-[#25D366] text-white rounded-lg">
                      <MessageCircle size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">WhatsApp</p>
                      <p className="font-bold text-green-600 group-hover:underline">Enviar mensaje</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="card p-6">
                <h2 className="font-bold text-gray-900 mb-4">Ubicación</h2>
                <div className="flex items-start gap-3 mb-4">
                  <MapPin size={18} className="text-[#E63946] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-gray-700">{SITE_CONFIG.address.full}</p>
                  </div>
                </div>
                {/* Map placeholder */}
                <div className="bg-gray-100 rounded-xl h-40 flex items-center justify-center border">
                  <div className="text-center text-gray-500 text-sm">
                    <MapPin size={24} className="mx-auto mb-1 text-[#003399]" />
                    <p>Jerez de la Frontera</p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="card p-6">
                <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Clock size={18} className="text-[#003399]" />
                  Horario de atención
                </h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lunes – Viernes</span>
                    <span className="font-medium text-gray-900">9:00–14:00 / 16:00–19:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sábado</span>
                    <span className="font-medium text-gray-900">9:00–14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Domingo</span>
                    <span className="text-red-500 font-medium">Cerrado</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
