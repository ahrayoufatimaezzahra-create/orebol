import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Política de Cookies',
  description: 'Información sobre el uso de cookies en orebol.com.',
  robots: { index: false },
}

export default function CookiesPage() {
  return (
    <>
      <section className="bg-gray-50 pt-10 pb-8 border-b">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Política de Cookies' }]} />
          <h1 className="mt-6 text-3xl font-black text-[#003399]">Política de Cookies</h1>
        </div>
      </section>
      <section className="py-12">
        <div className="container-custom max-w-3xl prose prose-gray">
          <p>
            Este sitio web utiliza cookies propias y de terceros para mejorar nuestros servicios y mostrarle contenido
            relacionado con sus preferencias.
          </p>
          <h2>¿Qué son las cookies?</h2>
          <p>
            Las cookies son pequeños archivos de texto que un sitio web almacena en el navegador del usuario. Se
            utilizan para recordar sus preferencias de navegación y mejorar la experiencia en el sitio.
          </p>
          <h2>Tipos de cookies que utilizamos</h2>
          <h3>Cookies necesarias</h3>
          <p>
            Son esenciales para el funcionamiento básico del sitio web. Sin ellas, algunas funciones no estarían
            disponibles. No requieren su consentimiento.
          </p>
          <h3>Cookies analíticas</h3>
          <p>
            Nos ayudan a entender cómo los usuarios interactúan con el sitio web, recogiendo información de forma
            anónima. Utilizamos Google Analytics para este fin.
          </p>
          <h2>¿Cómo gestionar las cookies?</h2>
          <p>
            Puede aceptar, rechazar o gestionar las cookies a través del banner de cookies que aparece en su primera
            visita. También puede configurar su navegador para rechazar todas o algunas cookies.
          </p>
          <h2>Más información</h2>
          <p>
            Para más información sobre la protección de sus datos personales, consulte nuestra{' '}
            <a href="/privacidad" className="text-[#003399]">Política de Privacidad</a>.
          </p>
          <p className="text-sm text-gray-500">Última actualización: enero de 2024</p>
        </div>
      </section>
    </>
  )
}
