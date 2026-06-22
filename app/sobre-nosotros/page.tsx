import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone, Clock, Award, Heart, Users, Target, ArrowRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Sobre Nosotros — Historia y Valores de Orebol',
  description:
    'Conoce la historia de Orebol, tu proveedor de confianza en equipamiento comercial para hostelería en Jerez de la Frontera desde hace más de 30 años. Distribuidores oficiales con servicio técnico propio.',
}

const VALUES = [
  {
    icon: <Award size={24} />,
    title: 'Experiencia',
    description: 'Más de 30 años en el sector del equipamiento para hostelería y comercio en la provincia de Cádiz.',
  },
  {
    icon: <Heart size={24} />,
    title: 'Compromiso',
    description: 'Nos comprometemos con cada cliente para encontrar la solución más adecuada a su negocio y presupuesto.',
  },
  {
    icon: <Users size={24} />,
    title: 'Cercanía',
    description: 'Somos un negocio local con vocación de servicio. Nuestros clientes son vecinos y parte de la comunidad.',
  },
  {
    icon: <Target size={24} />,
    title: 'Calidad',
    description: 'Solo trabajamos con marcas y productos que podemos garantizar. La calidad no es negociable.',
  },
]

const TEAM = [
  {
    name: 'Familia Orebol',
    role: 'Dirección y Gestión',
    description: 'La empresa familiar que inició este proyecto hace más de tres décadas y que sigue al frente del negocio con el mismo compromiso.',
  },
  {
    name: 'Equipo Técnico',
    role: 'Servicio Técnico Oficial',
    description: 'Técnicos certificados por los fabricantes, con formación continua en las últimas tecnologías del sector.',
  },
  {
    name: 'Equipo Comercial',
    role: 'Asesoramiento y Ventas',
    description: 'Profesionales con amplio conocimiento de producto para asesorarle en la mejor decisión de compra.',
  },
]

export default function SobreNosotrosPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-gray-50 to-white pt-10 pb-12 border-b">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Sobre Nosotros' }]} />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black text-[#003399] mb-4">Sobre Nosotros</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Más de treinta años equipando los mejores negocios de hostelería y comercio en Jerez de la Frontera y la
              provincia de Cádiz. Conócenos mejor.
            </p>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#003399] mb-6">Nuestra Historia</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-gray-900">Equipamiento Comercial Orebol</strong> nació en Jerez de la Frontera
                  hace más de tres décadas con una misión clara: ser el proveedor de referencia para los negocios de
                  hostelería y comercio de la provincia de Cádiz.
                </p>
                <p>
                  Desde nuestros inicios, apostamos por trabajar con las mejores marcas del sector y por ofrecer no solo
                  equipamiento de calidad, sino también un servicio técnico propio y especializado que acompañara a
                  nuestros clientes mucho más allá de la venta.
                </p>
                <p>
                  Con el tiempo, nos hemos convertido en distribuidores oficiales de <strong>Zanussi Professional</strong>,{' '}
                  <strong>General Electric</strong>, <strong>Teka</strong> y <strong>Magriñá</strong>, lo que nos permite
                  ofrecer garantía completa y servicio técnico certificado por los fabricantes.
                </p>
                <p>
                  Hoy somos un referente en Jerez y la provincia, con cientos de clientes activos que confían en nosotros
                  año tras año para equipar sus restaurantes, bares, hoteles, carnicerías, panaderías y todo tipo de
                  establecimientos comerciales.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '+30', label: 'Años de experiencia', color: 'bg-[#003399]' },
                { value: '+500', label: 'Clientes activos', color: 'bg-[#E63946]' },
                { value: '4', label: 'Marcas oficiales', color: 'bg-[#0044cc]' },
                { value: '100%', label: 'Compromiso local', color: 'bg-gray-800' },
              ].map((stat) => (
                <div key={stat.label} className={`${stat.color} text-white rounded-2xl p-6 text-center`}>
                  <p className="text-4xl font-black mb-1">{stat.value}</p>
                  <p className="text-sm opacity-80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#003399] mb-4">Nuestros Valores</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Los principios que guían nuestra forma de trabajar y de relacionarnos con nuestros clientes
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => (
              <div key={val.title} className="card p-6">
                <div className="p-3 bg-[#003399]/10 text-[#003399] rounded-xl w-fit mb-4">{val.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{val.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#003399] mb-4">Nuestro Equipo</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Un equipo de profesionales comprometidos con la excelencia en el servicio
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {TEAM.map((member) => (
              <div key={member.name} className="card p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#003399]/10 flex items-center justify-center mx-auto mb-4">
                  <Users size={24} className="text-[#003399]" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-[#E63946] text-sm font-medium mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl font-bold text-[#003399] mb-6">Dónde Encontrarnos</h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-[#E63946] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Dirección</p>
                    <p className="text-gray-600">{SITE_CONFIG.address.full}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={20} className="text-[#E63946] shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Teléfono</p>
                    <a href={SITE_CONFIG.phoneHref} className="text-[#003399] hover:underline">
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={20} className="text-[#E63946] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Horario</p>
                    <p className="text-gray-600">{SITE_CONFIG.hours.weekdays}</p>
                    <p className="text-gray-600">{SITE_CONFIG.hours.saturday}</p>
                    <p className="text-gray-500 text-sm">{SITE_CONFIG.hours.sunday}</p>
                  </div>
                </div>
              </div>
              <Link href="/contacto" className="btn-primary">
                Ir a Contacto
                <ArrowRight size={18} />
              </Link>
            </div>
            {/* Map placeholder */}
            <div className="bg-gray-200 rounded-2xl h-80 flex items-center justify-center border">
              <div className="text-center text-gray-500">
                <MapPin size={40} className="mx-auto mb-3 text-[#003399]" />
                <p className="font-semibold">Jerez de la Frontera, Cádiz</p>
                <p className="text-sm">Mapa disponible próximamente</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
