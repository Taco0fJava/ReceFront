import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: number;
  showNumber?: boolean;
}

export function StarRating({ 
  rating, 
  maxRating = 5, 
  size = 20,
  showNumber = true 
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[...Array(maxRating)].map((_, index) => {
          const starNumber = index + 1;
          
          if (starNumber <= fullStars) {
            // Full star
            return (
              <Star
                key={index}
                size={size}
                className="fill-[#F49E4C] text-[#F49E4C]"
              />
            );
          } else if (starNumber === fullStars + 1 && hasHalfStar) {
            // Half star
            return (
              <div key={index} className="relative">
                <Star
                  size={size}
                  className="text-gray-300"
                />
                <div className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
                  <Star
                    size={size}
                    className="fill-[#F49E4C] text-[#F49E4C]"
                  />
                </div>
              </div>
            );
          } else {
            // Empty star
            return (
              <Star
                key={index}
                size={size}
                className="text-gray-300"
              />
            );
          }
        })}
      </div>
      {showNumber && (
        <span className="ml-1 text-sm text-gray-600">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
