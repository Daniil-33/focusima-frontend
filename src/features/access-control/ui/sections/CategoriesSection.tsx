import { Category } from '@/types';
import { CategoryItem } from '../blocks/CategoryItem';

interface CategoriesSectionProps {
  categories: Category[];
  onToggle: (id: string, enabled: boolean) => void;
  disabled?: boolean;
}

export function CategoriesSection({
  categories,
  onToggle,
  disabled = false
}: CategoriesSectionProps) {
  return (
    <section className="mb-10">
      <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">Категории</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {categories.map((category, index) => (
          <CategoryItem
            key={category.id}
            category={category}
            onToggle={onToggle}
            disabled={disabled}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}