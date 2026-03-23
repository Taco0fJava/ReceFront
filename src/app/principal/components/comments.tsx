import { useState } from "react";
import { MessageCircle, Send, Trash2 } from "lucide-react";
import { StarRating } from "./star-rating";

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  date: string;
  rating?: number;
}

interface CommentsProps {
  recipeId: number;
}

export function Comments({ recipeId }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>(() => {
    const stored = localStorage.getItem(`comments_${recipeId}`);
    return stored ? JSON.parse(stored) : [];
  });
  const [newComment, setNewComment] = useState("");
  const [userName, setUserName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !userName.trim()) return;

    // Obtener la valoración del usuario para esta receta
    const sessionId = localStorage.getItem('sessionId') || Date.now().toString();
    localStorage.setItem('sessionId', sessionId);
    
    const userRating = localStorage.getItem(`rating_${recipeId}_${sessionId}`);
    const rating = userRating ? parseInt(userRating) : undefined;

    const comment: Comment = {
      id: Date.now().toString(),
      userId: sessionId,
      userName: userName.trim(),
      text: newComment.trim(),
      date: new Date().toISOString(),
      rating: rating
    };

    const updatedComments = [comment, ...comments];
    setComments(updatedComments);
    localStorage.setItem(`comments_${recipeId}`, JSON.stringify(updatedComments));
    setNewComment("");
  };

  const handleDelete = (commentId: string) => {
    const updatedComments = comments.filter(c => c.id !== commentId);
    setComments(updatedComments);
    localStorage.setItem(`comments_${recipeId}`, JSON.stringify(updatedComments));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Ahora mismo';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffMins < 1440) return `Hace ${Math.floor(diffMins / 60)} horas`;
    return `Hace ${Math.floor(diffMins / 1440)} días`;
  };

  const sessionId = localStorage.getItem('sessionId');

  return (
    <div className="mt-8">
      <div className="flex items-center gap-2 mb-6">
        <MessageCircle size={24} style={{ color: 'var(--recipe-red)' }} />
        <h3 className="text-gray-800">
          Comentarios ({comments.length})
        </h3>
      </div>

      {/* Add comment form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex flex-col sm:flex-row gap-2 mb-2">
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Tu nombre"
            className="w-full sm:w-48 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--recipe-red)] transition-colors"
          />
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Escribe un comentario..."
            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--recipe-red)] transition-colors"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            style={{ backgroundColor: 'var(--recipe-red)' }}
          >
            <Send size={20} />
            <span className="sm:hidden">Enviar</span>
          </button>
        </div>
      </form>

      {/* Comments list */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            Sé el primero en comentar esta receta
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 rounded-xl border-2 border-gray-100 hover:border-gray-200 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-800">{comment.userName}</p>
                  <p className="text-sm text-gray-500">{formatDate(comment.date)}</p>
                </div>
                {comment.userId === sessionId && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
              
              {/* Mostrar la valoración del usuario si existe */}
              {comment.rating && (
                <div className="mb-2">
                  <StarRating rating={comment.rating} size={16} showNumber={false} />
                </div>
              )}
              
              <p className="text-gray-700">{comment.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}