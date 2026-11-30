
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import emailjs from '@emailjs/browser'
import { Send, CheckCircle2 } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

export default function ContactForm() {
  const { t } = useLang()

  const [ok, setOk] = useState(false)
  const [err, setErr] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm()

  // EmailJS Configuration
  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  // Send Message
  const onSubmit = async (data) => {
    setErr(false)
    setOk(false)
    setLoading(true)

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
          subject: 'New Contact Message - Save Childhood Campaign'
        },
        {
          publicKey: PUBLIC_KEY
        }
      )

      setOk(true)
      reset()

    } catch (error) {
      console.error('EmailJS Error:', error)
      setErr(true)

    } finally {
      setLoading(false)
    }
  }

  // Reusable Input Component
  const F = ({ n, label, type = 'text', rules, area }) => (
    <div>
      <label
        htmlFor={n}
        className="mb-1 block text-sm font-semibold"
      >
        {label}
      </label>

      {area ? (
        <textarea
          id={n}
          rows={4}
          className="input"
          {...register(n, rules)}
        />
      ) : (
        <input
          id={n}
          type={type}
          className="input"
          {...register(n, rules)}
        />
      )}

      {errors[n] && (
        <p role="alert" className="mt-1 text-sm text-red-600">
          {errors[n].message}
        </p>
      )}
    </div>
  )

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="card space-y-4"
    >

      {/* Name */}
      <F
        n="name"
        label={t.f_name}
        rules={{
          required: t.e_req
        }}
      />

      {/* Email */}
      <F
        n="email"
        type="email"
        label={t.f_email}
        rules={{
          required: t.e_req,
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: t.e_email
          }
        }}
      />

      {/* Phone */}
      <F
        n="phone"
        type="tel"
        label={t.f_phone}
        rules={{
          required: t.e_req,
          pattern: {
            value: /^[0-9]{10}$/,
            message: t.e_phone
          }
        }}
      />

      {/* Message */}
      <F
        n="message"
        area
        label={t.f_msg}
        rules={{
          required: t.e_req,
          minLength: {
            value: 10,
            message: t.e_msg
          }
        }}
      />

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
            Sending...
          </>
        ) : (
          <>
            <Send size={18} />
            {t.send}
          </>
        )}
      </button>

      {/* Success Message */}
      {ok && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-xl bg-green-100 p-3 text-green-800"
        >
          <CheckCircle2 size={18} />
          {t.ok_form}
        </p>
      )}

      {/* Error Message */}
      {err && (
        <p
          role="alert"
          className="rounded-xl bg-red-100 p-3 text-red-800"
        >
          {t.err_send}
        </p>
      )}

    </form>
  )
}






// import { useState } from 'react'
// import { useForm } from 'react-hook-form'
// import { Send, CheckCircle2 } from 'lucide-react'
// import { useLang } from '../context/LanguageContext'
// import { CONTACT } from '../data/campaignData'
// export default function ContactForm() {
//   const { t } = useLang(); const [ok, setOk] = useState(false)
//   const { register, handleSubmit, reset, formState: { errors } } = useForm()
//   // No backend: the validated message is handed to WhatsApp so it reaches the organisation.
//   const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT // e.g. https://formspree.io/f/xxxx -> message arrives in your email
//   const [err, setErr] = useState(false)
//   const onSubmit = async (d) => {
//     setErr(false)
//     if (ENDPOINT) {
//       try {
//         const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
//         if (!r.ok) throw new Error()
//         setOk(true); reset()
//       } catch { setErr(true) }
//       return
//     }
//     const text = `${d.name} | ${d.phone} | ${d.email}\n${d.message}`
//     window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
//     setOk(true); reset()
//   }
//   const F = ({ n, label, type = 'text', rules, area }) => (
//     <div><label htmlFor={n} className="mb-1 block text-sm font-semibold">{label}</label>
//       {area ? <textarea id={n} rows={4} className="input" {...register(n, rules)} /> : <input id={n} type={type} className="input" {...register(n, rules)} />}
//       {errors[n] && <p role="alert" className="mt-1 text-sm text-red-600">{errors[n].message}</p>}</div>)
//   return (
//     <form onSubmit={handleSubmit(onSubmit)} noValidate className="card space-y-4">
//       <F n="name" label={t.f_name} rules={{ required: t.e_req }} />
//       <F n="email" type="email" label={t.f_email} rules={{ required: t.e_req, pattern: { value: /^\S+@\S+\.\S+$/, message: t.e_email } }} />
//       <F n="phone" type="tel" label={t.f_phone} rules={{ required: t.e_req, pattern: { value: /^[0-9]{10}$/, message: t.e_phone } }} />
//       <F n="message" area label={t.f_msg} rules={{ required: t.e_req, minLength: { value: 10, message: t.e_msg } }} />
//       <button className="btn-primary w-full"><Send size={18} />{t.send}</button>
//       {err && <p role="alert" className="rounded-xl bg-red-100 p-3 text-red-800">{t.err_send}</p>}
//       {ok && <p role="status" className="flex items-center gap-2 rounded-xl bg-green-100 p-3 text-green-800"><CheckCircle2 size={18} />{t.ok_form}</p>}
//     </form>
//   )
// }
