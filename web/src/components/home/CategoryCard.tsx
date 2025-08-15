import { ToolCategory } from '@/lib/tools';
import Link from 'next/link';

interface CategoryCardProps {
  category: ToolCategory;
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  const categorySlug = category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
  return (
    <Link href={`/category/${categorySlug}`}>
      <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer h-full flex items-center justify-center">
        <h3 className="text-xl font-semibold text-center">{category}</h3>
      </div>
    </Link>
  );
};

export default CategoryCard;
