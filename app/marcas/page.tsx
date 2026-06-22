import type { Metadata } from 'next'
import Link from 'next/link'
import { ExternalLink, CheckCircle, ArrowRight } from 'lucide-react'
import { BRANDS, SITE_CONFIG } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Marcas Oficiales — Zanussi, General Electric, Teka, Magriñá',
  description:
    'Somos distribuidores oficiales autorizados de Zanussi Professional, General Electric, Teka y Magriñá en Jerez de la Frontera y la provincia de Cádiz. Garantía y servicio oficial.',
}

export default function MarcasPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-gray-50 to-white pt-10 pb-12 border-b">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Marcas' }]} />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black text-[#003399] mb-4">
              Marcas Oficiales
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              En Orebol trabajamos exclusivamente con las mejores marcas del sector. Somos distribuidores y servicio
              técnico oficial, lo que garantiza productos originales, garantía completa y asistencia posventa de calidad.
            </p>
          </div>
        </div>
      </section>

      {/* Brands detail */}
      <section className="py-16">
        <div className="container-custom">
          <div className="space-y-16">
            {BRANDS.map((brand) => (
              <div
                key={brand.slug}
                id={brand.slug}
                className="grid md:grid-cols-3 gap-8 items-start scroll-mt-24"
              >
                {/* Brand logo & identity */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left">
                  <div
                    className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl font-black text-white mb-4 shadow-lg"
                    style={{ backgroundColor: brand.color }}
                  >
                    {brand.logo}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{brand.name}</h2>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    {brand.categories.map((cat) => (
                      <span
                        key={cat}
                        className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <p className="text-gray-600 leading-relaxed mb-6 text-lg">{brand.description}</p>
                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    {[
                      'Distribuidor oficial autorizado',
                      'Servicio técnico certificado',
                      'Piezas y recambios originales',
                      'Garantía oficial del fabricante',
                    ].map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle size={14} className="text-green-500 shrink-0" />
                        {feat}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    <Link href="/contacto" className="btn-primary text-sm py-2 px-5">
                      Consultar productos {brand.name}
                      <ArrowRight size={14} />
                    </Link>
                    {brand.website !== '#' && (
                      <a
                        href={brand.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-sm py-2 px-5"
                      >
                        Web oficial
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* More brands note */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-[#003399] mb-4">
            ¿Busca una marca específica?
          </h2>
          <p className="text-gray-600 mb-8">
            Además de las marcas principales, trabajamos con otros fabricantes y proveedores. Consúltenos
            sobre disponibilidad de equipos de marcas específicas.
          </p>
          <Link href="/contacto" className="btn-primary">
            Contactar con nosotros
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
