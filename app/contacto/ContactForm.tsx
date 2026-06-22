'use client'

import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import { SITE_CONFIG, CATEGORIES } from '@/lib/data'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    interest: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="card p-10 text-center">
        <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">¡Mensaje enviado!</h3>
        <p className="text-gray-600 mb-6 max-w-sm mx-auto">
          Hemos recibido su mensaje. Nos pondremos en contacto con usted en las próximas 24 horas en días laborables.
        </p>
        <p className="text-sm text-gray-500">
          Para consultas urgentes, llámenos al{' '}
          <a href={SITE_CONFIG.phoneHref} className="text-[#003399] font-semibold">
            {SITE_CONFIG.phone}
          </a>
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="card p-8 space-y-5">
      <h2 className="text-xl font-bold text-[#003399] mb-2">Envíenos un mensaje</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre completo <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm"
            placeholder="Su nombre y apellidos"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Empresa / Negocio</label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm"
            placeholder="Nombre de su establecimiento"
          />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm"
            placeholder="correo@ejemplo.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Teléfono <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm"
            placeholder="600 000 000"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Área de interés</label>
        <select
          value={form.interest}
          onChange={(e) => setForm({ ...form, interest: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm text-gray-700 bg-white"
        >
          <option value="">Seleccione una categoría...</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
          <option value="servicio-tecnico">Servicio Técnico / Reparación</option>
          <option value="control-metrologico">Control Metrológico</option>
          <option value="otro">Otro</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Mensaje <span className="text-red-500">*</span>
        </label>
        <textarea
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm resize-none"
          placeholder="Cuéntenos qué necesita. Cuantos más detalles nos dé, mejor podremos asesorarle..."
        />
      </div>
      <p className="text-xs text-gray-500">
        Al enviar este formulario acepta nuestra{' '}
        <a href="/privacidad" className="text-[#003399] underline">
          Política de Privacidad
        </a>
        . Sus datos serán tratados únicamente para atender su solicitud.
      </p>
      <button type="submit" className="btn-primary w-full justify-center py-4 text-base">
        <Send size={18} />
        Enviar mensaje
      </button>
    </form>
  )
}
