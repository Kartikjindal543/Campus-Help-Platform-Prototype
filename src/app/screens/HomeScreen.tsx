import { useNavigate } from "react-router";
import { Plus, Search, Bell, User, BookOpen, Laptop, Calculator, Languages } from "lucide-react";

const mockProblems = [
  {
    id: 1,
    title: "Need help with Calculus homework",
    category: "Math",
    icon: Calculator,
    time: "5 min ago",
    status: "Active",
  },
  {
    id: 2,
    title: "Looking for Python tutor",
    category: "Programming",
    icon: Laptop,
    time: "15 min ago",
    status: "Active",
  },
  {
    id: 3,
    title: "Spanish conversation practice",
    category: "Language",
    icon: Languages,
    time: "1 hour ago",
    status: "Completed",
  },
];

const categories = [
  { name: "Math", icon: Calculator },
  { name: "Programming", icon: Laptop },
  { name: "Language", icon: Languages },
  { name: "Study", icon: BookOpen },
];

export default function HomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-neutral-100">
      {/* Header */}
      <header className="bg-white border-b-2 border-neutral-900 p-4">
        <div className="max-w-sm mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Campus Help</h1>
            <p className="text-xs text-neutral-600">Welcome back, Student</p>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 border-2 border-neutral-900 bg-white flex items-center justify-center hover:bg-neutral-100">
              <Bell className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 border-2 border-neutral-900 bg-white flex items-center justify-center hover:bg-neutral-100">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-sm mx-auto p-4 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search for help..."
            className="w-full pl-10 pr-4 py-3 border-2 border-neutral-900 bg-white text-sm"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate("/post-problem")}
            className="p-4 bg-neutral-900 text-white border-2 border-neutral-900 hover:bg-neutral-800"
          >
            <Plus className="w-6 h-6 mx-auto mb-2" />
            <div className="text-sm font-medium">Post Problem</div>
          </button>
          <button
            onClick={() => navigate("/browse-helpers")}
            className="p-4 bg-white border-2 border-neutral-900 hover:bg-neutral-100"
          >
            <Search className="w-6 h-6 mx-auto mb-2" />
            <div className="text-sm font-medium">Find Helpers</div>
          </button>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-sm font-bold mb-3 uppercase">Categories</h2>
          <div className="grid grid-cols-4 gap-2">
            {categories.map((category) => (
              <button
                key={category.name}
                className="p-3 bg-white border-2 border-neutral-900 hover:bg-neutral-100"
              >
                <category.icon className="w-6 h-6 mx-auto mb-1" />
                <div className="text-xs">{category.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-sm font-bold mb-3 uppercase">Recent Requests</h2>
          <div className="space-y-3">
            {mockProblems.map((problem) => (
              <div
                key={problem.id}
                className="bg-white border-2 border-neutral-900 p-4 cursor-pointer hover:bg-neutral-50"
                onClick={() => navigate(`/chat/${problem.id}`)}
              >
                <div className="flex gap-3">
                  <div className="w-12 h-12 bg-neutral-200 border-2 border-neutral-900 flex items-center justify-center flex-shrink-0">
                    <problem.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm mb-1">{problem.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-neutral-600">
                      <span>{problem.category}</span>
                      <span>•</span>
                      <span>{problem.time}</span>
                    </div>
                  </div>
                  <div
                    className={`px-2 py-1 text-xs border-2 border-neutral-900 h-fit ${
                      problem.status === "Active"
                        ? "bg-white"
                        : "bg-neutral-200"
                    }`}
                  >
                    {problem.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-neutral-900">
        <div className="max-w-sm mx-auto grid grid-cols-3 gap-1 p-2">
          <button className="py-3 text-xs font-medium bg-neutral-900 text-white">
            HOME
          </button>
          <button
            onClick={() => navigate("/browse-helpers")}
            className="py-3 text-xs font-medium border-2 border-neutral-900 hover:bg-neutral-100"
          >
            HELPERS
          </button>
          <button className="py-3 text-xs font-medium border-2 border-neutral-900 hover:bg-neutral-100">
            PROFILE
          </button>
        </div>
      </nav>
    </div>
  );
}
