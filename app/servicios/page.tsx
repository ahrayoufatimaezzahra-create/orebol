import type { Metadata } from 'next'
import Link from 'next/link'
import { Wrench, Scale, Settings, ClipboardList, Phone, CheckCircle, ArrowRight } from 'lucide-react'
import { SERVICES, SITE_CONFIG } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Servicios — Técnico, Metrológico, Instalación y Mantenimiento',
  description:
    'Servicio técnico oficial para maquinaria de hostelería en Jerez de la Frontera. Control metrológico de balanzas, instalación de equipos y contratos de mantenimiento. Llámenos: 956 14 14 15.',
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'servicio-tecnico': <Wrench size={32} />,
  'control-metrologico': <Scale size={32} />,
  instalacion: <Settings size={32} />,
  mantenimiento: <ClipboardList size={32} />,
}

export default function ServiciosPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-gray-50 to-white pt-10 pb-12 border-b">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Servicios' }]} />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black text-[#003399] mb-4">Servicios</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              En Orebol no solo vendemos equipamiento profesional — le acompañamos durante toda la vida útil de sus
              máquinas. Desde la instalación hasta el mantenimiento, pasando por la reparación urgente.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="container-custom">
          <div className="space-y-16">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className="grid md:grid-cols-2 gap-10 items-start scroll-mt-24"
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="p-3 bg-[#003399]/10 text-[#003399] rounded-xl">
                      {SERVICE_ICONS[service.id]}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-[#003399]">{service.title}</h2>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6 text-lg">{service.description}</p>
                  <div className="flex gap-3 flex-wrap">
                    <Link href="/contacto" className="btn-primary text-sm py-2 px-5">
                      Solicitar servicio
                      <ArrowRight size={14} />
                    </Link>
                    <a href={SITE_CONFIG.phoneHref} className="btn-secondary text-sm py-2 px-5">
                      <Phone size={14} />
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>
                <div className="card p-6">
                  <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">
                    ¿Qué incluye?
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                        <span className="text-gray-700 text-sm">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage area */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[#003399] mb-4">
              Área de cobertura del servicio técnico
            </h2>
            <p className="text-gray-600 mb-8">
              Prestamos nuestros servicios técnicos principalmente en Jerez de la Frontera y el resto de la
              provincia de Cádiz. Para otras provincias de Andalucía, consúltenos disponibilidad.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              {[
                'Jerez de la Frontera',
                'Cádiz capital',
                'El Puerto de Santa María',
                'Sanlúcar de Barrameda',
                'Chiclana',
                'Algeciras',
                'La Línea',
                'Arcos de la Frontera',
              ].map((city) => (
                <div key={city} className="bg-white rounded-lg px-4 py-3 text-gray-700 font-medium border border-gray-200 shadow-sm">
                  {city}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="bg-[#E63946] text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            ¿Avería urgente en su establecimiento?
          </h2>
          <p className="text-red-100 mb-8 max-w-xl mx-auto">
            Sabemos que una avería puede paralizar su negocio. Contacte con nosotros y buscaremos la solución más rápida posible.
          </p>
          <a href={SITE_CONFIG.phoneHref} className="btn-outline text-base py-4 px-8 inline-flex items-center gap-3 justify-center">
            <Phone size={20} />
            Llamar ahora: {SITE_CONFIG.phone}
          </a>
        </div>
      </section>
    </>
  )
}
