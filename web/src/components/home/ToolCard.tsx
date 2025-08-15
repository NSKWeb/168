import { Tool } from '@/lib/tools';
import Link from 'next/link';

interface ToolCardProps {
  tool: Tool;
}

const ToolCard = ({ tool }: ToolCardProps) => {
  return (
    <Link href={`/tools/${tool.slug}`}>
      <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer h-full">
        <h3 className="text-xl font-semibold mb-2">{tool.name}</h3>
        <p className="text-gray-600">{tool.description}</p>
      </div>
    </Link>
  );
};

export default ToolCard;
