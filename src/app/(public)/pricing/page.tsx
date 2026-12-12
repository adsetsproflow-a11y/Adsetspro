import PricingPageClient from '@/components/pricing/PricingPageClient';

const pricingJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.adsetsproflow.com/pricing#webpage',
      url: 'https://www.adsetsproflow.com/pricing',
      name: 'Plans & Pricing | Adsetspro Flow',
      description:
        'Simple pricing for growing teams. Choose the Free plan for up to 3 users or the Premium plan at ₹300/user/month with unlimited projects and AI features, or request a custom enterprise setup.',
      isPartOf: { '@id': 'https://www.adsetsproflow.com/#website' },
      breadcrumb: { '@id': 'https://www.adsetsproflow.com/pricing#breadcrumb' },
      about: { '@id': 'https://www.adsetsproflow.com/#software' },
      inLanguage: 'en',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.adsetsproflow.com/pricing#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.adsetsproflow.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Pricing',
          item: 'https://www.adsetsproflow.com/pricing',
        },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://www.adsetsproflow.com/#software',
      name: 'Adsetspro Flow',
      url: 'https://www.adsetsproflow.com/',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Project Management Software',
      operatingSystem: 'Web',
      description:
        'All-in-one AI-powered project management tool for startups and growing teams. Includes a 14-day money-back guarantee on paid plans.',
      publisher: { '@id': 'https://www.adsetsproflow.com/#organization' },
      offers: [
        {
          '@type': 'Offer',
          '@id': 'https://www.adsetsproflow.com/pricing#free',
          name: 'Free Plan',
          description:
            'Up to 3 users with a 7-day free trial. Includes 2 projects, AI Assistant, Team Chat, and Work Analysis.',
          url: 'https://www.adsetsproflow.com/pricing',
          price: '0',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          eligibleQuantity: {
            '@type': 'QuantitativeValue',
            maxValue: 3,
            unitText: 'users',
          },
        },
        {
          '@type': 'Offer',
          '@id': 'https://www.adsetsproflow.com/pricing#premium',
          name: 'Premium Plan',
          description:
            'Full platform access with unlimited projects, AI Assistance, AI Smart Task Breakdown, AI Smart Analysis, Team Chat, Recurring Tasks and Task Reminders, and Web Tabs.',
          url: 'https://www.adsetsproflow.com/pricing',
          price: '300',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '300',
            priceCurrency: 'INR',
            billingDuration: 1,
            billingIncrement: 1,
            unitCode: 'MON',
            unitText: 'user / month',
          },
        },
      ],
    },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pricingJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <PricingPageClient />
    </>
  );
}
