import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Calculator, Laptop, Languages, BookOpen, DollarSign } from "lucide-react";

const categories = [
  { id: "math", name: "Math", icon: Calculator },
  { id: "programming", name: "Programming", icon: Laptop },
  { id: "language", name: "Language", icon: Languages },
  { id: "study", name: "Study", icon: BookOpen },
];

const urgencyLevels = [
  { id: "low", name: "Low - Within a week" },
  { id: "medium", name: "Medium - Within 2 days" },
  { id: "high", name: "High - Today" },
];

export default function PostProblemScreen() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedUrgency, setSelectedUrgency] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/browse-helpers");
  };

  return (
    <div className="min-h-screen bg-neutral-100">
      {/* Header */}
      <header className="bg-white border-b-2 border-neutral-900 p-4">
        <div className="max-w-sm mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate("/home")}
            className="w-10 h-10 border-2 border-neutral-900 bg-white flex items-center justify-center hover:bg-neutral-100"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">Post a Problem</h1>
        </div>
      </header>

      <div className="max-w-sm mx-auto p-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-2">Problem Title</label>
            <input
              type="text"
              placeholder="e.g., Need help with Calculus homework"
              className="w-full px-4 py-3 border-2 border-neutral-900 bg-white text-sm"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              placeholder="Describe your problem in detail..."
              rows={5}
              className="w-full px-4 py-3 border-2 border-neutral-900 bg-white text-sm resize-none"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-3 border-2 border-neutral-900 text-sm flex items-center gap-2 ${
                    selectedCategory === category.id
                      ? "bg-neutral-900 text-white"
                      : "bg-white hover:bg-neutral-100"
                  }`}
                >
                  <category.icon className="w-4 h-4" />
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Urgency */}
          <div>
            <label className="block text-sm font-medium mb-2">Urgency Level</label>
            <div className="space-y-2">
              {urgencyLevels.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setSelectedUrgency(level.id)}
                  className={`w-full p-3 border-2 border-neutral-900 text-sm text-left ${
                    selectedUrgency === level.id
                      ? "bg-neutral-900 text-white"
                      : "bg-white hover:bg-neutral-100"
                  }`}
                >
                  {level.name}
                </button>
              ))}
            </div>
          </div>

          {/* Budget */}
          <div>
            <label className="block text-sm font-medium mb-2">Offered Payment (Optional)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="number"
                placeholder="0"
                className="w-full pl-10 pr-4 py-3 border-2 border-neutral-900 bg-white text-sm"
              />
            </div>
            <p className="text-xs text-neutral-600 mt-1">Leave blank for free help</p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 bg-neutral-900 text-white font-medium border-2 border-neutral-900 hover:bg-neutral-800 transition-colors"
          >
            POST PROBLEM
          </button>
        </form>
      </div>
    </div>
  );
}
