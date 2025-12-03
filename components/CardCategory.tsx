import { ArrowUpRight } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  icon: LucideIcon;
  imageSeed: string;
  description: string;
}

export const CategoryCard = ({ category }: { category: Category }) => {
  return (
    <div className="group relative flex-shrink-0 w-[280px] h-[420px] rounded-2xl overflow-hidden cursor-pointer transition-transform duration-500 hover:-translate-y-2">

      <img
        src={`/event/${category.imageSeed}.jpg`}
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-80" />
      
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
      
        <div className="mb-4 transform translate-y-2 opacity-80 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white">
            <category.icon size={24} strokeWidth={1.5} />
          </div>
        </div>

        <div className="space-y-2 transform translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {category.name}
            </h3>
            <ArrowUpRight className="text-white opacity-0 -translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0" size={20} />
          </div>
        
          <p className="text-sm text-gray-300 line-clamp-2 overflow-hidden max-h-0 opacity-0 transition-all duration-500 ease-in-out group-hover:max-h-24 group-hover:opacity-100 group-hover:mt-2">
            {category.description}
          </p>
        </div>
      </div>

      <div className="absolute inset-0 rounded-2xl border-2 border-white/0 transition-colors duration-500 group-hover:border-white/20 pointer-events-none" />
    </div>
  );
};