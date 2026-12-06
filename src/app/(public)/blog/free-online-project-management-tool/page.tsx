import FreeProjectManagementToolBlogClient from '@/components/blog/FreeProjectManagementToolBlogClient';

const blogPostJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id': 'https://www.adsetsproflow.com/blog/free-online-project-management-tool#article',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.adsetsproflow.com/blog/free-online-project-management-tool',
      },
      headline: 'Free Online Project Management Tool: Simplify Teamwork with Adsetspro Flow',
      description:
        'Learn how a free online project management tool helps startups, freelancers, and growing teams manage tasks, projects, and collaboration in one place with Adsetspro Flow.',
      image: {
        '@type': 'ImageObject',
        url: 'https://www.adsetsproflow.com/images/adsetspro_flow_blog_image.webp',
      },
      datePublished: '2027-11-23',
      dateModified: '2027-11-23',
      author: {
        '@type': 'Organization',
        name: 'Adsetspro Flow',
        url: 'https://www.adsetsproflow.com/',
      },
      publisher: { '@id': 'https://www.adsetsproflow.com/#organization' },
      articleSection: 'Productivity & Team Management Guide',
      keywords: [
        'free online project management tool',
        'project management software',
        'task management',
        'team collaboration',
        'Adsetspro Flow',
      ],
      about: { '@id': 'https://www.adsetsproflow.com/#software' },
      timeRequired: 'PT5M',
      inLanguage: 'en',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.adsetsproflow.com/blog/free-online-project-management-tool#breadcrumb',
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
          name: 'Blog',
          item: 'https://www.adsetsproflow.com/blog',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Free Online Project Management Tool',
          item: 'https://www.adsetsproflow.com/blog/free-online-project-management-tool',
        },
      ],
    },
  ],
};

export default function BlogPostFreeProjectManagementTool() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <FreeProjectManagementToolBlogClient />
    </>
  );
}
