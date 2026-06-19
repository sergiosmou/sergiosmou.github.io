import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()

  const stats = [
    { value: '15+', label: t('about.experience') },
    { value: '200+', label: t('about.clients') },
    { value: '99%', label: t('about.accuracy') },
  ]

  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('about.title')}
            </h2>
            <p className="text-lg text-primary-100 leading-relaxed">
              {t('about.description')}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl"
              >
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm text-primary-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
