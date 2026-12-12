import type { Metadata } from 'next';
import Script from 'next/script';
import HomePageClient from '@/components/landing/HomePageClient';

export const metadata: Metadata = {
  title: 'Best Project Management Tool for Startups | Adsetspro Flow',
  description:
    'Start free with the best project management tool for startups. Manage tasks, projects & teams in one workspace with Adsetsproflow AI assistance.',
  keywords: [
    'Best project management tool',
    'Free project management tool',
    'Project management software',
    'Project management software for free',
    'Project management tool free',
    'Best Project Management Tool for Startups',
    'Adsetsproflow Project management tool free',
  ],
  alternates: {
    canonical: 'https://www.adsetsproflow.com/',
  },
  openGraph: {
    locale: 'en_US',
    type: 'website',
    title: 'Best Project Management Tool for Startups | Adsetspro Flow',
    description:
      'Start free with the best project management tool for startups. Manage tasks, projects & teams in one workspace with Adsetsproflow AI assistance.',
    url: 'https://www.adsetsproflow.com/',
  },
  verification: {
    google: 'S0GGd7-XEnzlD3D6UTDrAO1dXjc1W6kSiLoIyFyJbMg',
  },
};

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.adsetsproflow.com/#organization',
      name: 'Adsetspro Flow',
      url: 'https://www.adsetsproflow.com/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.adsetsproflow.com/logo.png',
      },
      description:
        'Adsetspro Flow is an all-in-one project management tool built for modern startups and growing teams, combining tasks, AI assistance, team chat, and smart progress analytics in one workspace.',
      sameAs: [
        'https://www.facebook.com/adsetsproflow',
        'https://www.instagram.com/adsetsproflow/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.adsetsproflow.com/#website',
      url: 'https://www.adsetsproflow.com/',
      name: 'Adsetspro Flow',
      publisher: { '@id': 'https://www.adsetsproflow.com/#organization' },
      inLanguage: 'en',
    },
    {
      '@type': 'WebPage',
      '@id': 'https://www.adsetsproflow.com/#webpage',
      url: 'https://www.adsetsproflow.com/',
      name: 'Adsetspro Flow | Project Management Tool Built for Your Startup Team',
      description:
        'Bring your entire workflow together in one workspace. Manage tasks, collaborate on documents, track project timelines, and let AI simplify your work from start to finish.',
      isPartOf: { '@id': 'https://www.adsetsproflow.com/#website' },
      about: { '@id': 'https://www.adsetsproflow.com/#software' },
      inLanguage: 'en',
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
        'AI-powered project management tool for startups and growing teams to organize tasks, manage projects, track progress in real time, and collaborate efficiently.',
      keywords: [
        'Best project management tool',
        'Free project management tool',
        'Project management software',
        'Project management software for free',
        'Project management tool free',
        'Best Project Management Tool for Startups',
        'Adsetsproflow Project management tool free',
      ],
      featureList: [
        'AI Assistance',
        'Team Chat',
        'Smart Analytics',
        'Smart Task Management',
        'Drag-and-drop Kanban and table views',
        'Gantt chart with milestones and live deadlines',
        'One-click employee task assignment with smart skill matching',
        'Real-time progress and stopwatch timers',
        'Role delegation and peer reviews',
        'Department task pipelines',
      ],
      publisher: { '@id': 'https://www.adsetsproflow.com/#organization' },
      potentialAction: {
        '@type': 'RegisterAction',
        name: 'Register Now',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: 'https://www.adsetsproflow.com/register',
          actionPlatform: [
            'https://schema.org/DesktopWebPlatform',
            'https://schema.org/MobileWebPlatform',
          ],
        },
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.adsetsproflow.com/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is Adsetspro Flow?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Adsetspro Flow is an all-in-one project management tool that helps startups and teams organize tasks, manage projects, track progress, and collaborate efficiently.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who can use Adsetspro Flow?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Adsetspro Flow is ideal for startups, small businesses, freelancers, and growing teams looking to manage projects and improve productivity.',
          },
        },
        {
          '@type': 'Question',
          name: 'What features does Adsetspro Flow offer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Adsetspro Flow offers AI assistance, team chat, smart analytics, and task management to help teams plan, collaborate, and complete work efficiently.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does Adsetspro Flow improve team productivity?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It simplifies task assignments, tracks deadlines, centralizes team communication, and helps everyone stay aligned with project goals.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can Adsetspro Flow help startups manage multiple projects?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, Adsetspro Flow helps startups organize multiple projects, prioritize tasks, monitor progress, and keep their teams focused on business goals.',
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <HomePageClient />
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zncgjgtuy6");
        `}
      </Script>
    </>
  );
}
