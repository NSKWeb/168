import { tools } from '@/lib/tools';
import ToolCard from './ToolCard';

const PopularTools = () => {
  const popularToolSlugs = [
    'pdf-to-docx',
    'png-to-jpg',
    'background-remover',
    'pdf-compression',
    'ocr-image-to-text',
    'mp4-to-mp3',
    'merge-pdfs',
    'ai-upscaler-4x',
  ];

  const popularTools = tools.filter((tool) => popularToolSlugs.includes(tool.slug));

  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">Popular Tools</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {popularTools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </section>
  );
};

export default PopularTools;
