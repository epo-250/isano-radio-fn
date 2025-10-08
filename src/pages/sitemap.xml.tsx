import { GetServerSideProps } from 'next';

// This generates the sitemap at /sitemap.xml
export default function Sitemap() {
  // This component will never be rendered
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const baseUrl = 'https://isanoradiofm.com';
  const currentDate = new Date().toISOString().split('T')[0];

  // Static pages
  const staticPages: Array<{
    url: string;
    priority: string;
    changefreq: string;
    lastmod?: string;
  }> = [
    { url: `${baseUrl}/`, priority: '1.0', changefreq: 'weekly' },
    { url: `${baseUrl}/team`, priority: '0.8', changefreq: 'monthly' },
    { url: `${baseUrl}/contact`, priority: '0.9', changefreq: 'monthly' },
    { url: `${baseUrl}/programs`, priority: '0.9', changefreq: 'weekly' },
    { url: `${baseUrl}/about`, priority: '0.7', changefreq: 'monthly' },
    { url: `${baseUrl}/advertise`, priority: '0.6', changefreq: 'monthly' },
    { url: `${baseUrl}/privacy`, priority: '0.3', changefreq: 'yearly' },
    { url: `${baseUrl}/terms`, priority: '0.3', changefreq: 'yearly' },
    { url: `${baseUrl}/cookies`, priority: '0.3', changefreq: 'yearly' },
  ];

  // Fetch dynamic data
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  
  const teamMembers: Array<{
    slug: string;
    isActive: boolean;
    updatedAt?: string;
  }> = [];
  const programs: Array<{
    slug: string;
    isActive: boolean;
    updatedAt?: string;
  }> = [];

  try {
    // Fetch team members
    const teamResponse = await fetch(`${apiBaseUrl}/team`);
    if (teamResponse.ok) {
      const teamData = await teamResponse.json();
      if (teamData.success && teamData.data) {
        // Flatten team members from grouped structure
        if (Array.isArray(teamData.data.presenter)) teamMembers.push(...teamData.data.presenter);
        if (Array.isArray(teamData.data.technical)) teamMembers.push(...teamData.data.technical);
        if (Array.isArray(teamData.data.management)) teamMembers.push(...teamData.data.management);
      }
    }

    // Fetch programs
    const programsResponse = await fetch(`${apiBaseUrl}/programs`);
    if (programsResponse.ok) {
      const programsData = await programsResponse.json();
      if (programsData.success && Array.isArray(programsData.data)) {
        programs.push(...programsData.data);
      }
    }
  } catch (error) {
    console.error('Error fetching data for sitemap:', error);
  }

  // Generate dynamic pages
  const dynamicPages: Array<{
    url: string;
    priority: string;
    changefreq: string;
    lastmod?: string;
  }> = [];

  // Add team member pages
  teamMembers.forEach(member => {
    if (member.slug && member.isActive) {
      dynamicPages.push({
        url: `${baseUrl}/team/${member.slug}`,
        priority: '0.7',
        changefreq: 'monthly',
        lastmod: member.updatedAt ? new Date(member.updatedAt).toISOString().split('T')[0] : currentDate
      });
    }
  });

  // Add program pages
  programs.forEach(program => {
    if (program.slug && program.isActive) {
      dynamicPages.push({
        url: `${baseUrl}/programs/${program.slug}`,
        priority: '0.8',
        changefreq: 'weekly',
        lastmod: program.updatedAt ? new Date(program.updatedAt).toISOString().split('T')[0] : currentDate
      });
    }
  });

  // Combine all pages
  const allPages = [...staticPages, ...dynamicPages];

  // Generate XML
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map(page => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod || currentDate}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};
