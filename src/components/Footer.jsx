import { useTranslation } from 'react-i18next'
import { Phone, Mail, MapPin } from 'lucide-react'
import logo from '../assets/SGM_logotypo_transparent.png'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="mb-4">
              <img src={logo} alt="SGM Redovisning" className="h-12 [filter:brightness(1.8)drop-shadow(0_0_4px_rgba(147,197,253,0.6))]" />
            </div>
            <p className="text-gray-400 leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.quick_links')}</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-primary-400 transition-colors">{t('nav.home')}</a></li>
              <li><a href="#services" className="hover:text-primary-400 transition-colors">{t('nav.services')}</a></li>
              <li><a href="#about" className="hover:text-primary-400 transition-colors">{t('nav.about')}</a></li>
              <li><a href="#contact" className="hover:text-primary-400 transition-colors">{t('nav.contact')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.contact_info')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-primary-400 shrink-0" />
                <span>{t('contact.address_value')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary-400 shrink-0" />
                <span>{t('contact.phone_value')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary-400 shrink-0" />
                <span>{t('contact.email_value')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2024 SGM Redovisning. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  )
}
