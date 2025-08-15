import { posts } from '@/lib/posts';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import type { Metadata } from 'next';

interface PostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} - Multi-Tool Platform Blog`,
    description: post.description,
  };
}

const postComponentMap = {
  'top-10-online-tools-2025': dynamic(() => import('@/components/blog/posts/Top10OnlineTools')),
  'how-to-convert-png-to-pdf': dynamic(() => import('@/components/blog/posts/HowToConvertPngToPdf')),
  'ai-tools-that-save-hours': dynamic(() => import('@/components/blog/posts/AiToolsThatSaveHours')),
};


const PostPage = ({ params }: PostPageProps) => {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const PostComponent = postComponentMap[post.slug as keyof typeof postComponentMap];

  if (!PostComponent) {
    notFound();
  }

  return (
    <div>
      <Link href="/blog" className="text-blue-500 hover:underline mb-8 block">
        &larr; Back to Blog
      </Link>
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <div className="text-gray-600 mb-8">
        <p>{post.description}</p>
      </div>
      <PostComponent />
    </div>
  );
};

export default PostPage;
