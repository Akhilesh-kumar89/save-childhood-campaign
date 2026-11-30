import { FaWhatsapp } from 'react-icons/fa'
import { CONTACT } from '../data/campaignData'
export default function WhatsAppButton() {
  return <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 left-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"><FaWhatsapp size={28} /></a>
}
