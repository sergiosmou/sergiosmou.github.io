import { useTranslation } from 'react-i18next'
import { ArrowRight, Calculator } from 'lucide-react'
import SigmaAnimation from './SigmaAnimation'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-primary-50 via-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="flex-shrink-0">
            <SigmaAnimation />
          </div>

          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 rounded-full px-4 py-1.5 mb-6 text-sm font-medium">
              <Calculator size={16} />
              <span>SGM Redovisning</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center md:items-start gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/25"
              >
                {t('hero.cta')}
                <ArrowRight size={18} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 border-2 border-primary-200 text-primary-700 px-8 py-3.5 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                {t('hero.secondary_cta')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
