import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Search, Star, Filter } from "lucide-react";

const mockHelpers = [
  {
    id: 1,
    name: "Sarah Johnson",
    major: "Mathematics",
    year: "Senior",
    rating: 4.8,
    reviews: 24,
    skills: ["Calculus", "Statistics", "Linear Algebra"],
    hourlyRate: "$15/hr",
    available: true,
  },
  {
    id: 2,
    name: "Mike Chen",
    major: "Computer Science",
    year: "Junior",
    rating: 4.9,
    reviews: 31,
    skills: ["Python", "Java", "Web Dev"],
    hourlyRate: "$20/hr",
    available: true,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    major: "Spanish Literature",
    year: "Senior",
    rating: 5.0,
    reviews: 18,
    skills: ["Spanish", "Writing", "Grammar"],
    hourlyRate: "Free",
    available: false,
  },
  {
    id: 4,
    name: "David Kim",
    major: "Engineering",
    year: "Graduate",
    rating: 4.7,
    reviews: 42,
    skills: ["Physics", "Chemistry", "Math"],
    hourlyRate: "$18/hr",
    available: true,
  },
];

export default function BrowseHelpersScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-neutral-100 pb-20">
      {/* Header */}
      <header className="bg-white border-b-2 border-neutral-900 p-4">
        <div className="max-w-sm mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate("/home")}
            className="w-10 h-10 border-2 border-neutral-900 bg-white flex items-center justify-center hover:bg-neutral-100"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">Find Helpers</h1>
        </div>
      </header>

      <div className="max-w-sm mx-auto p-4 space-y-4">
        {/* Search and Filter */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search by skill or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-neutral-900 bg-white text-sm"
            />
          </div>
          <button className="px-4 border-2 border-neutral-900 bg-white hover:bg-neutral-100">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Tags */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button className="px-3 py-1 text-xs border-2 border-neutral-900 bg-neutral-900 text-white whitespace-nowrap">
            All
          </button>
          <button className="px-3 py-1 text-xs border-2 border-neutral-900 bg-white hover:bg-neutral-100 whitespace-nowrap">
            Available Now
          </button>
          <button className="px-3 py-1 text-xs border-2 border-neutral-900 bg-white hover:bg-neutral-100 whitespace-nowrap">
            Free Help
          </button>
          <button className="px-3 py-1 text-xs border-2 border-neutral-900 bg-white hover:bg-neutral-100 whitespace-nowrap">
            Top Rated
          </button>
        </div>

        {/* Results Count */}
        <div className="text-sm text-neutral-600">
          {mockHelpers.length} helpers available
        </div>

        {/* Helper Cards */}
        <div className="space-y-3">
          {mockHelpers.map((helper) => (
            <div
              key={helper.id}
              onClick={() => navigate(`/helper/${helper.id}`)}
              className="bg-white border-2 border-neutral-900 p-4 cursor-pointer hover:bg-neutral-50"
            >
              <div className="flex gap-3 mb-3">
                {/* Avatar */}
                <div className="w-16 h-16 bg-neutral-200 border-2 border-neutral-900 flex items-center justify-center flex-shrink-0">
                  <div className="text-xl font-bold">
                    {helper.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-bold text-sm">{helper.name}</h3>
                    {helper.available && (
                      <span className="px-2 py-0.5 text-xs border border-neutral-900 bg-white whitespace-nowrap">
                        Available
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-600 mb-1">
                    {helper.major} • {helper.year}
                  </p>
                  <div className="flex items-center gap-1 text-xs">
                    <Star className="w-3 h-3 fill-neutral-900" />
                    <span className="font-medium">{helper.rating}</span>
                    <span className="text-neutral-600">({helper.reviews})</span>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1 mb-2">
                {helper.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 text-xs border border-neutral-900 bg-neutral-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Rate */}
              <div className="text-sm font-medium">{helper.hourlyRate}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
