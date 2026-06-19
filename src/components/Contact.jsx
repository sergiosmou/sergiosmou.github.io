import { useTranslation } from 'react-i18next'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Contact() {
  const { t } = useTranslation()

  const contactInfo = [
    { icon: MapPin, label: t('contact.address'), value: t('contact.address_value') },
    { icon: Phone, label: t('contact.phone'), value: t('contact.phone_value') },
    { icon: Mail, label: t('contact.email'), value: t('contact.email_value') },
    { icon: Clock, label: t('contact.hours'), value: t('contact.hours_value') },
  ]

  return (
    <section id="contact" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all"
            >
              <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon size={24} className="text-primary-600" />
              </div>
              <div className="text-sm font-medium text-gray-500 mb-1">{label}</div>
              <div className="font-semibold text-gray-900">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
