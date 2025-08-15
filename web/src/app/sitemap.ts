import { MetadataRoute } from 'next';
import { tools } from '@/lib/tools';
import { posts } from '@/lib/posts';

const URL = 'https://yourdomain.com'; // Replace with the actual domain

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { url: `${URL}/`, lastModified: new Date() },
    { url: `${URL}/about`, lastModified: new Date() },
    { url: `${URL}/contact`, lastModified: new Date() },
    { url: `${URL}/privacy`, lastModified: new Date() },
    { url: `${URL}/terms`, lastModified: new Date() },
    { url: `${URL}/blog`, lastModified: new Date() },
  ];

  const toolRoutes = tools.map((tool) => ({
    url: `${URL}/tools/${tool.slug}`,
    lastModified: new Date(),
  }));

  const postRoutes = posts.map((post) => ({
    url: `${URL}/blog/${post.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...toolRoutes, ...postRoutes];
}
