import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Lock, AlertCircle, Loader2, Ticket, ArrowLeft, CheckCircle } from "lucide-react";
import { PageTransition } from "../components/PageTransition";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    const result = await register(name, email, password);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        navigate("/explore");
      }, 2000);
    } else {
      setError(result.message || "Failed to register");
      setIsLoading(false);
    }
  };

  return (
    <PageTransition className="min-h-screen flex">
      {/* Left Side - Form */}
      <div 
        className={`w-full lg:w-1/2 min-h-screen flex flex-col justify-between bg-white p-6 sm:p-10 lg:p-16 transition-all duration-700 ease-out ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Back to Home */}
        <div 
          className={`transition-all duration-700 delay-100 ease-out ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-gray-500 hover:text-black transition-colors duration-300 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to home</span>
          </Link>
        </div>

        {/* Form Container */}
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full py-12">
          {/* Success State */}
          {success ? (
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-black mb-3">Welcome Aboard!</h2>
              <p className="text-gray-500 mb-8">
                Your account has been created successfully. Redirecting you to explore...
              </p>
              <Loader2 className="w-6 h-6 animate-spin mx-auto text-black" />
            </div>
          ) : (
            <>
              {/* Header with Logo Inline */}
              <div 
                className={`mb-8 transition-all duration-700 delay-200 ease-out ${
                  mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                    <Ticket className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl font-bold text-black tracking-tight">ConcertHub</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-black mb-3 tracking-tight">
                  Create Account
                </h1>
                <p className="text-gray-500 text-lg">
                  Join thousands of music lovers discovering live events
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium flex items-center gap-2 animate-pulse">
                  <AlertCircle className="w-5 h-5 shrink-0" /> {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div 
                  className={`space-y-1.5 transition-all duration-700 delay-300 ease-out ${
                    mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Full Name
                  </label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-black transition-colors duration-300" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl outline-none focus:border-black focus:ring-2 focus:ring-black/5 transition-all duration-300 font-medium text-black placeholder:text-gray-400"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div 
                  className={`space-y-1.5 transition-all duration-700 delay-400 ease-out ${
                    mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Email Address
                  </label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-black transition-colors duration-300" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl outline-none focus:border-black focus:ring-2 focus:ring-black/5 transition-all duration-300 font-medium text-black placeholder:text-gray-400"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div 
                  className={`space-y-1.5 transition-all duration-700 delay-500 ease-out ${
                    mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Password
                  </label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-black transition-colors duration-300" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl outline-none focus:border-black focus:ring-2 focus:ring-black/5 transition-all duration-300 font-medium text-black placeholder:text-gray-400"
                      placeholder="Create a password"
                    />
                  </div>
                </div>

                <div 
                  className={`space-y-1.5 transition-all duration-700 delay-600 ease-out ${
                    mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Confirm Password
                  </label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-black transition-colors duration-300" />
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl outline-none focus:border-black focus:ring-2 focus:ring-black/5 transition-all duration-300 font-medium text-black placeholder:text-gray-400"
                      placeholder="Confirm your password"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-4 bg-black text-white rounded-full font-semibold hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 active:scale-[0.98] transition-all duration-300 flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                    mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: mounted ? '700ms' : '0ms' }}
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Create Account"
                  )}
                </button>
              </form>

              {/* Sign In Link */}
              <p 
                className={`text-center text-sm text-gray-500 mt-8 font-medium transition-all duration-700 ease-out ${
                  mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: mounted ? '800ms' : '0ms' }}
              >
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-black font-semibold hover:underline underline-offset-4"
                >
                  Sign in
                </Link>
              </p>
            </>
          )}
        </div>
      </div>

      {/* Right Side - Artistic Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-black">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2070&auto=format&fit=crop')`,
          }}
        />
        
        <div 
          className="absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: `radial-gradient(circle at center, white 1px, transparent 1px)`,
            backgroundSize: '8px 8px',
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
        
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        <div className="absolute inset-0 flex flex-col justify-end p-16">
          <div 
            className={`transition-all duration-1000 delay-500 ease-out ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <blockquote className="text-white text-2xl font-medium leading-relaxed mb-6 max-w-md">
              &ldquo;Where words fail, music speaks.&rdquo;
            </blockquote>
            <cite className="text-white/60 text-sm not-italic">
              — Hans Christian Andersen
            </cite>
          </div>

          <div 
            className={`flex gap-12 mt-12 pt-8 border-t border-white/10 transition-all duration-1000 delay-700 ease-out ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div>
              <div className="text-3xl font-bold text-white">50K+</div>
              <div className="text-white/50 text-sm mt-1">Active Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">10K+</div>
              <div className="text-white/50 text-sm mt-1">Concerts</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">150+</div>
              <div className="text-white/50 text-sm mt-1">Cities</div>
            </div>
          </div>
        </div>

        <div className="absolute top-8 right-8 w-24 h-24 border border-white/10 rounded-full" />
        <div className="absolute top-12 right-12 w-16 h-16 border border-white/10 rounded-full" />
      </div>
    </PageTransition>
  );
}
