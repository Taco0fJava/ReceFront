import { Clock, ChefHat } from "lucide-react";
import { StarRating } from "./star-rating";

export interface Recipe {
  id: number;
  name: string;
  image: string;
  rating: number;
  time: number;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
  servings: number;
}

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
}

export function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-white"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        {/* Difficulty badge */}
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 rounded-full text-xs font-medium text-white backdrop-blur-sm" 
                style={{ backgroundColor: 'var(--recipe-teal)' }}>
            {recipe.difficulty}
          </span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5">
        <h3 className="mb-3 text-gray-800 line-clamp-1">
          {recipe.name}
        </h3>
        
        {/* Rating */}
        <div className="mb-3">
          <StarRating rating={recipe.rating} size={18} />
        </div>
        
        {/* Time and servings */}
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <Clock size={16} style={{ color: 'var(--recipe-red)' }} />
            <span>{recipe.time} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ChefHat size={16} style={{ color: 'var(--recipe-orange)' }} />
            <span>{recipe.servings} porciones</span>
          </div>
        </div>
      </div>
    </div>
  );
}