import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'

export default function SEO() {
  const { t, i18n } = useTranslation()

  return (
    <Helmet>
      <html lang={i18n.language} />
      <title>{t('meta.title')}</title>
      <meta name="description" content={t('meta.description')} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href="https://sgmredovisning.se" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={t('meta.title')} />
      <meta property="og:description" content={t('meta.description')} />
      <meta property="og:locale" content={i18n.language === 'sv' ? 'sv_SE' : 'en_US'} />
      <meta property="og:site_name" content="SGM Redovisning" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'AccountingService',
          name: 'SGM Redovisning',
          description: t('meta.description'),
          url: 'https://sgmredovisning.se',
          telephone: '+46812345 67',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Storgatan 12',
            addressLocality: 'Stockholm',
            postalCode: '111 22',
            addressCountry: 'SE',
          },
          openingHours: 'Mo-Fr 08:00-17:00',
          areaServed: {
            '@type': 'Country',
            name: 'Sweden',
          },
        })}
      </script>
    </Helmet>
  )
}
