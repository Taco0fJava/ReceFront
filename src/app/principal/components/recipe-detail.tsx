import { X, Clock, ChefHat, Users } from "lucide-react";
import { StarRating } from "./star-rating";
import { Recipe } from "./recipe-card";
import { Comments } from "./comments";
import { UserRating } from "./user-rating";

interface RecipeDetailProps {
  recipe: Recipe;
  onClose: () => void;
}

export function RecipeDetail({ recipe, onClose }: RecipeDetailProps) {
  const handleRate = (rating: number) => {
    console.log(`Receta valorada con ${rating} estrellas`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full my-4 sm:my-8 shadow-2xl relative max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 p-2 rounded-full bg-white/90 hover:bg-white shadow-lg transition-colors"
        >
          <X size={24} className="text-gray-800" />
        </button>
        
        {/* Hero Image */}
        <div className="relative h-56 sm:h-80 overflow-hidden rounded-t-2xl">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 text-white">
            <h2 className="text-2xl sm:text-4xl mb-2 text-white">{recipe.name}</h2>
            <div className="flex items-center gap-1">
              <StarRating rating={recipe.rating} size={20} showNumber={true} />
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4 sm:p-8">
          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div 
              className="p-3 sm:p-4 rounded-xl flex items-center gap-3" 
              style={{ backgroundColor: 'var(--recipe-yellow)' }}
            >
              <div className="p-2 sm:p-3 rounded-lg" style={{ backgroundColor: 'var(--recipe-orange)' }}>
                <Clock size={20} className="text-white sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-700">Tiempo</p>
                <p className="text-sm sm:text-base font-semibold text-gray-800">{recipe.time} min</p>
              </div>
            </div>
            
            <div 
              className="p-3 sm:p-4 rounded-xl flex items-center gap-3" 
              style={{ backgroundColor: 'var(--recipe-yellow)' }}
            >
              <div className="p-2 sm:p-3 rounded-lg" style={{ backgroundColor: 'var(--recipe-teal)' }}>
                <ChefHat size={20} className="text-white sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-700">Dificultad</p>
                <p className="text-sm sm:text-base font-semibold text-gray-800">{recipe.difficulty}</p>
              </div>
            </div>
            
            <div 
              className="p-3 sm:p-4 rounded-xl flex items-center gap-3" 
              style={{ backgroundColor: 'var(--recipe-yellow)' }}
            >
              <div className="p-2 sm:p-3 rounded-lg" style={{ backgroundColor: 'var(--recipe-blue)' }}>
                <Users size={20} className="text-white sm:w-6 sm:h-6" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-700">Porciones</p>
                <p className="text-sm sm:text-base font-semibold text-gray-800">{recipe.servings}</p>
              </div>
            </div>
          </div>
          
          {/* Ingredients */}
          <div className="mb-6 sm:mb-8">
            <h3 
              className="text-base sm:text-lg mb-3 sm:mb-4 pb-2 border-b-2 text-white p-3 rounded-lg" 
              style={{ 
                borderColor: 'var(--recipe-orange)',
                backgroundColor: 'var(--recipe-red)'
              }}
            >
              Ingredientes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {recipe.ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg hover:shadow-md transition-shadow"
                  style={{ backgroundColor: 'rgba(59, 142, 165, 0.1)' }}
                >
                  <div 
                    className="w-2 h-2 rounded-full flex-shrink-0" 
                    style={{ backgroundColor: 'var(--recipe-orange)' }}
                  />
                  <span className="text-sm sm:text-base text-gray-700">{ingredient}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Instructions */}
          <div>
            <h3 
              className="text-base sm:text-lg mb-3 sm:mb-4 pb-2 border-b-2 text-white p-3 rounded-lg" 
              style={{ 
                borderColor: 'var(--recipe-orange)',
                backgroundColor: 'var(--recipe-red)'
              }}
            >
              Preparación
            </h3>
            <div className="space-y-3 sm:space-y-4">
              {recipe.instructions.map((instruction, index) => (
                <div key={index} className="flex gap-3 sm:gap-4">
                  <div 
                    className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white font-semibold text-sm sm:text-base"
                    style={{ backgroundColor: 'var(--recipe-red)' }}
                  >
                    {index + 1}
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 pt-0.5 sm:pt-1">{instruction}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* User Rating */}
          <div className="mt-6 sm:mt-8 py-4 sm:py-6 border-t-2 border-gray-200">
            <UserRating 
              recipeId={recipe.id}
              onRate={handleRate}
            />
          </div>
          
          {/* Comments section */}
          <div className="border-t-2 border-gray-200 pt-6 sm:pt-8">
            <Comments 
              recipeId={recipe.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}