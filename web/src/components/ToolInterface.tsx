import { Tool } from '@/lib/tools';

interface ToolInterfaceProps {
  tool: Tool;
}

const ToolInterface = ({ tool }: ToolInterfaceProps) => {
  return (
    <div className="w-full max-w-4xl mx-auto p-8 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-bold mb-4">{tool.name}</h2>
      <p className="text-gray-600 mb-8">{tool.description}</p>
      <div className="border-dashed border-2 border-gray-300 rounded-lg p-16 text-center">
        <p className="text-gray-500">Tool-specific UI will be here.</p>
      </div>
    </div>
  );
};

export default ToolInterface;
