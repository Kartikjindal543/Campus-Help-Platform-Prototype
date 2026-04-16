import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Star, ThumbsUp } from "lucide-react";

const ratingCategories = [
  { id: "knowledge", label: "Knowledge" },
  { id: "communication", label: "Communication" },
  { id: "patience", label: "Patience" },
  { id: "helpfulness", label: "Helpfulness" },
];

export default function FeedbackScreen() {
  const navigate = useNavigate();
  const { helperId } = useParams();
  const [overallRating, setOverallRating] = useState(0);
  const [categoryRatings, setCategoryRatings] = useState<Record<string, number>>({});
  const [comment, setComment] = useState("");
  const [wouldRecommend, setWouldRecommend] = useState<boolean | null>(null);

  const handleCategoryRating = (categoryId: string, rating: number) => {
    setCategoryRatings({
      ...categoryRatings,
      [categoryId]: rating,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Show success message and navigate
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-neutral-100">
      {/* Header */}
      <header className="bg-white border-b-2 border-neutral-900 p-4">
        <div className="max-w-sm mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate(`/chat/${helperId}`)}
            className="w-10 h-10 border-2 border-neutral-900 bg-white flex items-center justify-center hover:bg-neutral-100"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">Rate Your Experience</h1>
        </div>
      </header>

      <div className="max-w-sm mx-auto p-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Helper Info */}
          <div className="bg-white border-2 border-neutral-900 p-4 text-center">
            <div className="w-16 h-16 bg-neutral-200 border-2 border-neutral-900 mx-auto mb-3 flex items-center justify-center">
              <div className="text-xl font-bold">SJ</div>
            </div>
            <div className="font-bold">Sarah Johnson</div>
            <div className="text-sm text-neutral-600">Mathematics Tutor</div>
          </div>

          {/* Overall Rating */}
          <div className="bg-white border-2 border-neutral-900 p-6">
            <h2 className="text-sm font-bold mb-4 text-center">Overall Rating</h2>
            <div className="flex justify-center gap-2 mb-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setOverallRating(rating)}
                  className="p-2 hover:scale-110 transition-transform"
                >
                  <Star
                    className={`w-10 h-10 ${
                      rating <= overallRating
                        ? "fill-neutral-900 stroke-neutral-900"
                        : "fill-neutral-200 stroke-neutral-900"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="text-center text-sm text-neutral-600">
              {overallRating === 0 && "Tap to rate"}
              {overallRating === 1 && "Poor"}
              {overallRating === 2 && "Fair"}
              {overallRating === 3 && "Good"}
              {overallRating === 4 && "Very Good"}
              {overallRating === 5 && "Excellent"}
            </div>
          </div>

          {/* Category Ratings */}
          <div className="bg-white border-2 border-neutral-900 p-4">
            <h2 className="text-sm font-bold mb-4">Rate Specific Areas</h2>
            <div className="space-y-4">
              {ratingCategories.map((category) => (
                <div key={category.id}>
                  <div className="text-sm mb-2">{category.label}</div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => handleCategoryRating(category.id, rating)}
                        className="flex-1 aspect-square border-2 border-neutral-900 hover:bg-neutral-100 transition-colors"
                        style={{
                          backgroundColor:
                            rating <= (categoryRatings[category.id] || 0)
                              ? "rgb(23, 23, 23)"
                              : "white",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendation */}
          <div className="bg-white border-2 border-neutral-900 p-4">
            <h2 className="text-sm font-bold mb-4">Would you recommend this helper?</h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setWouldRecommend(true)}
                className={`py-3 border-2 border-neutral-900 font-medium flex items-center justify-center gap-2 ${
                  wouldRecommend === true
                    ? "bg-neutral-900 text-white"
                    : "bg-white hover:bg-neutral-100"
                }`}
              >
                <ThumbsUp className="w-5 h-5" />
                YES
              </button>
              <button
                type="button"
                onClick={() => setWouldRecommend(false)}
                className={`py-3 border-2 border-neutral-900 font-medium ${
                  wouldRecommend === false
                    ? "bg-neutral-900 text-white"
                    : "bg-white hover:bg-neutral-100"
                }`}
              >
                NO
              </button>
            </div>
          </div>

          {/* Written Feedback */}
          <div className="bg-white border-2 border-neutral-900 p-4">
            <h2 className="text-sm font-bold mb-4">Additional Comments (Optional)</h2>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share more about your experience..."
              rows={5}
              className="w-full px-4 py-3 border-2 border-neutral-900 bg-white text-sm resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={overallRating === 0}
            className="w-full py-4 bg-neutral-900 text-white font-medium border-2 border-neutral-900 hover:bg-neutral-800 transition-colors disabled:bg-neutral-300 disabled:border-neutral-300 disabled:cursor-not-allowed"
          >
            SUBMIT FEEDBACK
          </button>
        </form>
      </div>
    </div>
  );
}
