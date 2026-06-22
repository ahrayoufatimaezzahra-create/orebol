import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Scissors,
  Flame,
  Thermometer,
  Scale,
  Monitor,
  LayoutGrid,
  Zap,
  Wrench,
  ArrowRight,
} from 'lucide-react'
import { CATEGORIES } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Productos — Equipamiento Comercial para Hostelería',
  description:
    'Catálogo completo de equipamiento comercial para hostelería y comercio: maquinaria de corte, cocinas industriales, equipos de frío, balanzas, TPV, mobiliario y más. Distribuidores Zanussi, Teka, GE y Magriñá en Jerez.',
}

const ICONS: Record<string, React.ReactNode> = {
  'maquinaria-hosteleria': <Scissors size={40} />,
  'cocinas-industriales': <Flame size={40} />,
  'equipos-frio': <Thermometer size={40} />,
  'balanzas-basculas': <Scale size={40} />,
  'registradoras-tpv': <Monitor size={40} />,
  'estanterias-mobiliario': <LayoutGrid size={40} />,
  'pequeno-electrodomestico': <Zap size={40} />,
  'repuestos-reparacion': <Wrench size={40} />,
}

export default function ProductsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-b from-gray-50 to-white pt-10 pb-12 border-b">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Productos' }]} />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black text-[#003399] mb-4">
              Nuestros Productos
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Más de 30 años distribuyendo equipamiento profesional para hostelería y comercio en Jerez de la Frontera y la
              provincia de Cádiz. Distribuidores oficiales de las mejores marcas del sector.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/productos/${cat.slug}`}
                className="card p-8 group hover:border-2 hover:border-[#003399] border-2 border-transparent flex flex-col"
              >
                <div className="text-[#003399] mb-5 group-hover:scale-110 transition-transform duration-200">
                  {ICONS[cat.slug]}
                </div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">{cat.name}</h2>
                <p className="text-sm text-gray-500 leading-relaxed flex-1">{cat.description}</p>
                <div className="flex items-center gap-1 mt-5 text-[#003399] text-sm font-semibold">
                  Ver productos <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#003399] text-white">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-black mb-3">
            ¿No encuentra lo que busca?
          </h2>
          <p className="text-blue-200 mb-8 max-w-xl mx-auto">
            Contamos con un catálogo mucho más amplio. Contáctenos y le asesoraremos sobre la mejor solución para su negocio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="btn-primary justify-center">
              Solicitar Presupuesto
            </Link>
            <a href="tel:+34956141415" className="btn-outline justify-center">
              956 14 14 15
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
