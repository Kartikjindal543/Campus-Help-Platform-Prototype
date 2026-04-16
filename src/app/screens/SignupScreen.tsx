import { Link, useNavigate } from "react-router";
import { User, Lock, Mail, GraduationCap } from "lucide-react";

export default function SignupScreen() {
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white border-2 border-neutral-900 p-8">
        {/* Logo/Title */}
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-neutral-200 border-2 border-neutral-900 mx-auto mb-4 flex items-center justify-center">
            <div className="text-2xl font-bold">CP</div>
          </div>
          <h1 className="text-2xl font-bold mb-2">Create Account</h1>
          <p className="text-sm text-neutral-600">Join your campus community</p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="text"
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 border-2 border-neutral-900 bg-white text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="email"
                placeholder="student@campus.edu"
                className="w-full pl-10 pr-4 py-3 border-2 border-neutral-900 bg-white text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Major</label>
            <div className="relative">
              <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="text"
                placeholder="Computer Science"
                className="w-full pl-10 pr-4 py-3 border-2 border-neutral-900 bg-white text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border-2 border-neutral-900 bg-white text-sm"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-neutral-900 text-white font-medium border-2 border-neutral-900 hover:bg-neutral-800 transition-colors mt-6"
          >
            SIGN UP
          </button>
        </form>

        {/* Links */}
        <div className="mt-6 text-center">
          <div className="text-sm text-neutral-600">
            Already have an account?{" "}
            <Link to="/" className="font-medium text-neutral-900 hover:underline">
              Log In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
