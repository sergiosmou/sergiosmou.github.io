import { useTranslation } from 'react-i18next'
import { BookOpen, FileText, Receipt, Users, TrendingUp, Rocket } from 'lucide-react'

const serviceIcons = [BookOpen, FileText, Receipt, Users, TrendingUp, Rocket]
const serviceKeys = ['bookkeeping', 'annual_reports', 'tax', 'payroll', 'advisory', 'startup']

export default function Services() {
  const { t } = useTranslation()

  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('services.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {serviceKeys.map((key, i) => {
            const Icon = serviceIcons[i]
            return (
              <div
                key={key}
                className="group p-6 lg:p-8 rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-100/50 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                  <Icon size={24} className="text-primary-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {t(`services.${key}.title`)}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t(`services.${key}.description`)}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
