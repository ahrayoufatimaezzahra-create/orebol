import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Aviso Legal',
  description: 'Aviso legal de Equipamiento Comercial Orebol, Jerez de la Frontera.',
  robots: { index: false },
}

export default function AvisoLegalPage() {
  return (
    <>
      <section className="bg-gray-50 pt-10 pb-8 border-b">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Aviso Legal' }]} />
          <h1 className="mt-6 text-3xl font-black text-[#003399]">Aviso Legal</h1>
        </div>
      </section>
      <section className="py-12">
        <div className="container-custom max-w-3xl prose prose-gray">
          <h2>Datos identificativos</h2>
          <p>
            En cumplimiento con el deber de información recogido en artículo 10 de la Ley 34/2002, de 11 de julio, de
            Servicios de la Sociedad de la Información y del Comercio Electrónico, a continuación se reflejan los
            siguientes datos:
          </p>
          <ul>
            <li><strong>Denominación social:</strong> Equipamiento Comercial Orebol</li>
            <li><strong>Domicilio:</strong> Jerez de la Frontera, Cádiz, España</li>
            <li><strong>Teléfono:</strong> 956 14 14 15</li>
            <li><strong>Email:</strong> info@orebol.com</li>
            <li><strong>Web:</strong> https://orebol.com</li>
          </ul>
          <h2>Objeto</h2>
          <p>
            El presente Aviso Legal regula el uso del sitio web orebol.com (en adelante, &ldquo;el Sitio Web&rdquo;), del
            que es titular Equipamiento Comercial Orebol.
          </p>
          <h2>Propiedad intelectual e industrial</h2>
          <p>
            Los derechos de propiedad intelectual del contenido de las páginas web, su diseño gráfico y códigos son
            titularidad de Equipamiento Comercial Orebol. Queda prohibida su reproducción total o parcial sin
            autorización expresa.
          </p>
          <h2>Exclusión de garantías y responsabilidad</h2>
          <p>
            Equipamiento Comercial Orebol no se hace responsable, en ningún caso, de los daños y perjuicios de
            cualquier naturaleza que pudieran ocasionar el acceso o el uso de los contenidos del Sitio Web.
          </p>
          <h2>Ley aplicable y jurisdicción</h2>
          <p>
            La relación entre Equipamiento Comercial Orebol y el usuario se regirá por la normativa española vigente.
            Para la resolución de cualquier controversia las partes se someten, con renuncia expresa a cualquier otro
            fuero, a los Juzgados y Tribunales de Jerez de la Frontera.
          </p>
          <p className="text-sm text-gray-500">Última actualización: enero de 2024</p>
        </div>
      </section>
    </>
  )
}
