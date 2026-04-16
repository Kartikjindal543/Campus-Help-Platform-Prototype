import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Star, MessageCircle, Award, Clock } from "lucide-react";

const mockHelperDetails = {
  1: {
    name: "Sarah Johnson",
    major: "Mathematics",
    year: "Senior",
    rating: 4.8,
    reviews: 24,
    skills: ["Calculus", "Statistics", "Linear Algebra", "Geometry"],
    hourlyRate: "$15/hr",
    available: true,
    bio: "I love helping fellow students understand math concepts. 3+ years of tutoring experience.",
    helpedStudents: 45,
    responseTime: "~30 min",
    completionRate: "95%",
  },
};

const mockReviews = [
  {
    id: 1,
    student: "John D.",
    rating: 5,
    comment: "Excellent tutor! Very patient and explains things clearly.",
    date: "2 days ago",
  },
  {
    id: 2,
    student: "Maria S.",
    rating: 5,
    comment: "Helped me ace my calculus exam. Highly recommend!",
    date: "1 week ago",
  },
  {
    id: 3,
    student: "Alex K.",
    rating: 4,
    comment: "Very knowledgeable and helpful. Would work with again.",
    date: "2 weeks ago",
  },
];

export default function HelperProfileScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const helper = mockHelperDetails[Number(id) as keyof typeof mockHelperDetails] || mockHelperDetails[1];

  return (
    <div className="min-h-screen bg-neutral-100 pb-24">
      {/* Header */}
      <header className="bg-white border-b-2 border-neutral-900 p-4">
        <div className="max-w-sm mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate("/browse-helpers")}
            className="w-10 h-10 border-2 border-neutral-900 bg-white flex items-center justify-center hover:bg-neutral-100"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">Helper Profile</h1>
        </div>
      </header>

      <div className="max-w-sm mx-auto p-4 space-y-4">
        {/* Profile Card */}
        <div className="bg-white border-2 border-neutral-900 p-6">
          <div className="flex gap-4 mb-4">
            {/* Avatar */}
            <div className="w-20 h-20 bg-neutral-200 border-2 border-neutral-900 flex items-center justify-center flex-shrink-0">
              <div className="text-2xl font-bold">
                {helper.name.split(" ").map((n) => n[0]).join("")}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <h2 className="font-bold text-lg mb-1">{helper.name}</h2>
              <p className="text-sm text-neutral-600 mb-2">
                {helper.major} • {helper.year}
              </p>
              <div className="flex items-center gap-1 text-sm">
                <Star className="w-4 h-4 fill-neutral-900" />
                <span className="font-medium">{helper.rating}</span>
                <span className="text-neutral-600">({helper.reviews} reviews)</span>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          {helper.available && (
            <div className="inline-flex items-center gap-2 px-3 py-1 border-2 border-neutral-900 bg-neutral-100 text-sm mb-4">
              <div className="w-2 h-2 bg-neutral-900 rounded-full" />
              Available Now
            </div>
          )}

          {/* Bio */}
          <p className="text-sm mb-4">{helper.bio}</p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="text-center">
              <Award className="w-5 h-5 mx-auto mb-1" />
              <div className="text-lg font-bold">{helper.helpedStudents}</div>
              <div className="text-xs text-neutral-600">Students</div>
            </div>
            <div className="text-center">
              <Clock className="w-5 h-5 mx-auto mb-1" />
              <div className="text-lg font-bold">{helper.responseTime}</div>
              <div className="text-xs text-neutral-600">Response</div>
            </div>
            <div className="text-center">
              <Star className="w-5 h-5 mx-auto mb-1" />
              <div className="text-lg font-bold">{helper.completionRate}</div>
              <div className="text-xs text-neutral-600">Complete</div>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-4">
            <h3 className="text-sm font-bold mb-2">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {helper.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-xs border-2 border-neutral-900 bg-neutral-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Rate */}
          <div className="text-center py-3 border-2 border-neutral-900 bg-neutral-50">
            <div className="text-lg font-bold">{helper.hourlyRate}</div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white border-2 border-neutral-900 p-4">
          <h3 className="font-bold mb-4">Reviews ({mockReviews.length})</h3>
          <div className="space-y-4">
            {mockReviews.map((review) => (
              <div key={review.id} className="border-b-2 border-neutral-200 last:border-0 pb-4 last:pb-0">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-neutral-200 border border-neutral-900 flex items-center justify-center text-xs font-bold">
                    {review.student[0]}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{review.student}</div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < review.rating ? "fill-neutral-900" : "fill-neutral-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-neutral-600">{review.date}</span>
                </div>
                <p className="text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-neutral-900 p-4">
        <div className="max-w-sm mx-auto flex gap-3">
          <button
            onClick={() => navigate(`/chat/${id}`)}
            className="flex-1 py-3 bg-neutral-900 text-white font-medium border-2 border-neutral-900 hover:bg-neutral-800 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            SEND MESSAGE
          </button>
        </div>
      </div>
    </div>
  );
}
