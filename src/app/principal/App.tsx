import { useState } from "react";
import { RecipeCard, Recipe } from "./components/recipe-card";
import { RecipeDetail } from "./components/recipe-detail";
import { ChefHat, Search } from "lucide-react";

const recipes: Recipe[] = [
  {
    id: 1,
    name: "Tacos al Pastor",
    image: "https://images.unsplash.com/photo-1707604341704-74abdc25e52a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWNvcyUyMG1leGljYW4lMjBmb29kfGVufDF8fHx8MTc3MDcwMDIzNnww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.8,
    time: 45,
    difficulty: "Media",
    servings: 4,
    ingredients: [
      "500g de carne de cerdo",
      "2 piñas pequeñas",
      "Tortillas de maíz",
      "Cilantro fresco",
      "Cebolla morada",
      "Limones",
      "Chile guajillo",
      "Especias mexicanas"
    ],
    instructions: [
      "Marinar la carne con especias y jugo de piña durante 2 horas.",
      "Cortar la carne en trozos finos y cocinar en un sartén caliente.",
      "Calentar las tortillas en un comal o sartén.",
      "Montar los tacos con carne, piña, cebolla y cilantro.",
      "Servir con limón y salsa al gusto."
    ]
  },
  {
    id: 2,
    name: "Pasta Carbonara",
    image: "https://images.unsplash.com/photo-1655662844229-d2c2a81f09ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGl0YWxpYW58ZW58MXx8fHwxNzcwNjcxMjc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    time: 30,
    difficulty: "Fácil",
    servings: 4,
    ingredients: [
      "400g de espagueti",
      "200g de panceta o tocino",
      "4 yemas de huevo",
      "100g de queso parmesano",
      "Pimienta negra",
      "Sal al gusto"
    ],
    instructions: [
      "Cocinar la pasta en agua con sal hasta que esté al dente.",
      "Cortar la panceta en cubos y dorar en una sartén sin aceite.",
      "Batir las yemas con el queso parmesano rallado.",
      "Mezclar la pasta caliente con la panceta y retirar del fuego.",
      "Agregar la mezcla de huevo y queso, revolviendo rápidamente.",
      "Servir inmediatamente con pimienta negra recién molida."
    ]
  },
  {
    id: 3,
    name: "Sushi Roll",
    image: "https://images.unsplash.com/photo-1700324822763-956100f79b0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMGphcGFuZXNlJTIwZm9vZHxlbnwxfHx8fDE3NzA2NjY5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.7,
    time: 60,
    difficulty: "Difícil",
    servings: 3,
    ingredients: [
      "2 tazas de arroz para sushi",
      "Vinagre de arroz",
      "Hojas de nori",
      "Salmón fresco",
      "Aguacate",
      "Pepino",
      "Salsa de soya",
      "Wasabi y jengibre"
    ],
    instructions: [
      "Cocinar el arroz y mezclarlo con vinagre de arroz.",
      "Colocar una hoja de nori sobre la esterilla de bambú.",
      "Extender una capa fina de arroz sobre el nori.",
      "Colocar los ingredientes en el centro del arroz.",
      "Enrollar firmemente usando la esterilla de bambú.",
      "Cortar en porciones y servir con salsa de soya."
    ]
  },
  {
    id: 4,
    name: "Paella Valenciana",
    image: "https://images.unsplash.com/photo-1682988771291-da784f151ef7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWVsbGElMjBzcGFuaXNoJTIwcmljZXxlbnwxfHx8fDE3NzA3NDUxNzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.6,
    time: 90,
    difficulty: "Media",
    servings: 6,
    ingredients: [
      "400g de arroz bomba",
      "Pollo troceado",
      "Conejo troceado",
      "Judías verdes",
      "Garrofón",
      "Tomate rallado",
      "Azafrán",
      "Pimentón",
      "Aceite de oliva"
    ],
    instructions: [
      "Dorar el pollo y el conejo en aceite de oliva.",
      "Añadir las verduras y sofreír unos minutos.",
      "Agregar el tomate rallado y el pimentón.",
      "Incorporar el arroz y el azafrán, dorar ligeramente.",
      "Añadir el caldo caliente y cocinar sin remover.",
      "Dejar reposar 5 minutos antes de servir."
    ]
  },
  {
    id: 5,
    name: "Pizza Margherita",
    image: "https://images.unsplash.com/photo-1680405620826-83b0f0f61b28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMG1hcmdoZXJpdGElMjBpdGFsaWFufGVufDF8fHx8MTc3MDcyMDQ3OHww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.8,
    time: 25,
    difficulty: "Fácil",
    servings: 2,
    ingredients: [
      "1 masa de pizza",
      "200g de salsa de tomate",
      "250g de mozzarella fresca",
      "Albahaca fresca",
      "Aceite de oliva virgen extra",
      "Sal y orégano"
    ],
    instructions: [
      "Precalentar el horno a temperatura máxima (250°C).",
      "Extender la masa de pizza en una superficie enharinada.",
      "Cubrir con salsa de tomate dejando un borde.",
      "Distribuir la mozzarella cortada en rodajas.",
      "Hornear durante 10-12 minutos hasta que esté dorada.",
      "Añadir albahaca fresca y aceite de oliva antes de servir."
    ]
  },
  {
    id: 6,
    name: "Ramen Japonés",
    image: "https://images.unsplash.com/photo-1653697469316-955d5ebe5994?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYW1lbiUyMG5vb2RsZXMlMjBib3dsfGVufDF8fHx8MTc3MDY5OTM5NXww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    time: 120,
    difficulty: "Difícil",
    servings: 4,
    ingredients: [
      "Fideos ramen frescos",
      "Caldo de huesos de cerdo",
      "Chashu (cerdo marinado)",
      "Huevos marinados",
      "Cebollín fresco",
      "Alga nori",
      "Brotes de bambú",
      "Aceite de sésamo"
    ],
    instructions: [
      "Preparar el caldo de huesos cocinando durante varias horas.",
      "Marinar el cerdo con salsa de soya y mirin, luego hornear.",
      "Cocinar los huevos 6 minutos, pelar y marinar en salsa.",
      "Cocinar los fideos según las instrucciones del paquete.",
      "Calentar el caldo y servir sobre los fideos.",
      "Decorar con chashu, huevo, cebollín y alga nori."
    ]
  }
];

export default function App() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <header 
        className="shadow-md"
        style={{ backgroundColor: 'var(--recipe-red)' }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4 sm:mb-6">
            <div className="flex items-center gap-2 sm:gap-3">
              <div 
                className="p-2 sm:p-3 rounded-xl"
                style={{ backgroundColor: 'var(--recipe-orange)' }}
              >
                <ChefHat size={28} className="text-white sm:w-8 sm:h-8" />
              </div>
              <div className="text-center sm:text-left">
                <h1 className="text-2xl sm:text-3xl text-white">Mi Recetario</h1>
                <p className="text-white/80 text-xs sm:text-sm">Las mejores recetas del mundo</p>
              </div>
            </div>
          </div>
          
          {/* Search bar */}
          <div className="relative">
            <Search 
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400" 
              size={20} 
            />
            <input
              type="text"
              placeholder="Buscar recetas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 text-sm sm:text-base rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white/40 backdrop-blur-sm"
            />
          </div>
        </div>
      </header>
      
      {/* Main content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
        {filteredRecipes.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <p className="text-gray-500 text-base sm:text-lg">No se encontraron recetas</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => setSelectedRecipe(recipe)}
              />
            ))}
          </div>
        )}
      </main>
      
      {/* Recipe detail modal */}
      {selectedRecipe && (
        <RecipeDetail
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  );
}
