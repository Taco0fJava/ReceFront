import { useState } from "react";
import { Star } from "lucide-react";

interface UserRatingProps {
  recipeId: number;
  onRate: (rating: number) => void;
  currentRating?: number;
}

export function UserRating({ recipeId, onRate, currentRating = 0 }: UserRatingProps) {
  const [hoveredStar, setHoveredStar] = useState(0);
  const [userRating, setUserRating] = useState(() => {
    const sessionId = localStorage.getItem('sessionId') || Date.now().toString();
    localStorage.setItem('sessionId', sessionId);
    const stored = localStorage.getItem(`rating_${recipeId}_${sessionId}`);
    return stored ? parseInt(stored) : currentRating;
  });

  const handleClick = (rating: number) => {
    const sessionId = localStorage.getItem('sessionId') || Date.now().toString();
    localStorage.setItem('sessionId', sessionId);
    setUserRating(rating);
    localStorage.setItem(`rating_${recipeId}_${sessionId}`, rating.toString());
    onRate(rating);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-sm text-gray-600">Tu valoración</p>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleClick(star)}
            onMouseEnter={() => setHoveredStar(star)}
            onMouseLeave={() => setHoveredStar(0)}
            className="transition-transform hover:scale-110 cursor-pointer"
          >
            <Star
              size={32}
              className={
                star <= (hoveredStar || userRating)
                  ? "fill-[#F49E4C] text-[#F49E4C]"
                  : "text-gray-300"
              }
            />
          </button>
        ))}
      </div>
      {userRating > 0 && (
        <p className="text-sm text-gray-600">
          Has valorado con {userRating} {userRating === 1 ? 'estrella' : 'estrellas'}
        </p>
      )}
    </div>
  );
}