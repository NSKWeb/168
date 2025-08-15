import { tools } from '@/lib/tools';
import ToolInterface from '@/components/ToolInterface';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PngToJpgConverter from '@/components/tools/PngToJpgConverter';

interface ToolPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const tool = tools.find((t) => t.slug === params.slug);

  if (!tool) {
    return {
      title: 'Tool Not Found',
    };
  }

  return {
    title: `${tool.name} - Multi-Tool Platform`,
    description: tool.description,
  };
}

const ToolPage = ({ params }: ToolPageProps) => {
  const tool = tools.find((t) => t.slug === params.slug);

  if (!tool) {
    notFound();
  }

  const renderTool = () => {
    switch (tool.slug) {
      case 'png-to-jpg':
        return <PngToJpgConverter />;
      default:
        return <ToolInterface tool={tool} />;
    }
  };

  return <div>{renderTool()}</div>;
};

export default ToolPage;
