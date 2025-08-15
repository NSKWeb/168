import { toolCategories } from '@/lib/tools';
import CategoryCard from './CategoryCard';

const CategoriesSection = () => {
  return (
    <section id="tools" className="py-20">
      <h2 className="text-3xl font-bold text-center mb-12">Tool Categories</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {toolCategories.map((category) => (
          <CategoryCard key={category} category={category} />
        ))}
      </div>
    </section>
  );
};

export default CategoriesSection;
