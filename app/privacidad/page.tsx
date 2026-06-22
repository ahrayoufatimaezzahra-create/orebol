import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Política de Privacidad',
  description: 'Política de privacidad de Equipamiento Comercial Orebol.',
  robots: { index: false },
}

export default function PrivacidadPage() {
  return (
    <>
      <section className="bg-gray-50 pt-10 pb-8 border-b">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Política de Privacidad' }]} />
          <h1 className="mt-6 text-3xl font-black text-[#003399]">Política de Privacidad</h1>
        </div>
      </section>
      <section className="py-12">
        <div className="container-custom max-w-3xl prose prose-gray">
          <h2>Responsable del tratamiento</h2>
          <p>
            <strong>Identidad:</strong> Equipamiento Comercial Orebol<br />
            <strong>Dirección:</strong> Jerez de la Frontera, Cádiz, España<br />
            <strong>Teléfono:</strong> 956 14 14 15<br />
            <strong>Email:</strong> info@orebol.com
          </p>
          <h2>Finalidad del tratamiento</h2>
          <p>
            Los datos personales que nos facilite a través de los formularios de contacto se utilizarán exclusivamente
            para:
          </p>
          <ul>
            <li>Responder a sus consultas y solicitudes de información</li>
            <li>Enviarle presupuestos y propuestas comerciales solicitadas</li>
            <li>Gestionar los servicios contratados</li>
          </ul>
          <h2>Legitimación</h2>
          <p>
            La base legal para el tratamiento de sus datos es el consentimiento del propio interesado (art. 6.1.a
            RGPD) al rellenar los formularios de contacto.
          </p>
          <h2>Conservación de datos</h2>
          <p>
            Sus datos se conservarán mientras exista un interés mutuo para mantener el fin del tratamiento. Una vez
            finalizada la relación, los datos se conservarán debidamente bloqueados durante los plazos legalmente
            exigidos.
          </p>
          <h2>Destinatarios</h2>
          <p>
            Sus datos no serán cedidos a terceros, salvo obligación legal.
          </p>
          <h2>Sus derechos</h2>
          <p>
            Tiene derecho a acceder, rectificar, suprimir, oponerse, limitar el tratamiento y la portabilidad de sus
            datos. Puede ejercer estos derechos contactando con nosotros en info@orebol.com.
          </p>
          <h2>Reclamaciones</h2>
          <p>
            Tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos
            (www.aepd.es).
          </p>
          <p className="text-sm text-gray-500">Última actualización: enero de 2024</p>
        </div>
      </section>
    </>
  )
}
