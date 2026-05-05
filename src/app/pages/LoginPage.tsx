import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, AlertCircle, Loader2, Ticket, X, ArrowLeft, CheckCircle } from "lucide-react";
import { PageTransition } from "../components/PageTransition";

export function LoginPage() {
  const { login, resetPassword } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  // Forgot password modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const [forgotError, setForgotError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const result = await login(email, password, rememberMe);
    if (result.success) {
      navigate("/explore");
    } else {
      setError(result.message || "Failed to login");
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setForgotError("");
    setForgotLoading(true);

    const result = await resetPassword(forgotEmail);
    if (result.success) {
      setForgotSuccess(true);
    } else {
      setForgotError(result.message || "Failed to send reset email");
    }
    setForgotLoading(false);
  };

  const closeForgotModal = () => {
    setShowForgotModal(false);
    setForgotEmail("");
    setForgotSuccess(false);
    setForgotError("");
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
          {/* Header with Logo Inline */}
          <div 
            className={`mb-10 transition-all duration-700 delay-200 ease-out ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                <Ticket className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-black tracking-tight">ConcertHub</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-black mb-3 tracking-tight">
              Welcome back!
            </h1>
            <p className="text-gray-500 text-lg">
              Your concerts, your tickets, all in one place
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
              className={`space-y-1.5 transition-all duration-700 delay-400 ease-out ${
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
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <div 
              className={`flex items-center justify-between transition-all duration-700 delay-500 ease-out ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
                />
                <span className="text-sm text-gray-600 group-hover:text-black transition-colors">
                  Remember me
                </span>
              </label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 bg-black text-white rounded-full font-semibold hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 active:scale-[0.98] transition-all duration-300 flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: mounted ? '600ms' : '0ms' }}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <p 
            className={`text-center text-sm text-gray-500 mt-8 font-medium transition-all duration-700 ease-out ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: mounted ? '700ms' : '0ms' }}
          >
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="text-black font-semibold hover:underline underline-offset-4"
            >
              Sign up
            </Link>
          </p>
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
              &ldquo;Music is the universal language of mankind.&rdquo;
            </blockquote>
            <cite className="text-white/60 text-sm not-italic">
              — Henry Wadsworth Longfellow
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

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div 
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeForgotModal}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {!forgotSuccess ? (
              <>
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-black mb-2">Reset Password</h2>
                  <p className="text-gray-500 text-sm">
                    Enter your email address and we&apos;ll send you a link to reset your password.
                  </p>
                </div>

                {forgotError && (
                  <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" /> {forgotError}
                  </div>
                )}

                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider block mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:border-black focus:ring-2 focus:ring-black/5 transition-all duration-300 font-medium text-black placeholder:text-gray-400"
                      placeholder="you@example.com"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="w-full py-3.5 bg-black text-white rounded-full font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex justify-center items-center gap-2 disabled:opacity-50"
                  >
                    {forgotLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      "Send Reset Link"
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-black mb-2">Check Your Email</h2>
                <p className="text-gray-500 text-sm mb-6">
                  We&apos;ve sent a password reset link to <strong>{forgotEmail}</strong>
                </p>
                <button
                  onClick={closeForgotModal}
                  className="w-full py-3.5 bg-black text-white rounded-full font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  Back to Login
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </PageTransition>
  );
}
