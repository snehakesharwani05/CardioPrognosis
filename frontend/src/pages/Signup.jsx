import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  LogIn,
  ShieldCheck,
  Activity,
  BarChart3,
} from "lucide-react";
import logo from "../assets/logo.jpeg";

function Signup() {
  const navigate = useNavigate();
  const cardRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError("");
  };

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const maxTilt = 6.5;
    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;

    setTilt({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      active: false,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      return setError("Please enter your full name.");
    }
    if (!formData.email.trim()) {
      return setError("Please enter a valid email address.");
    }
    if (formData.password.length < 6) {
      return setError("Password must be at least 6 characters long.");
    }
    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match.");
    }
    if (!formData.agreeTerms) {
      return setError("Please agree to the terms to continue.");
    }

    setLoading(true);
    setError("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5fbf9] via-[#eaf5f1] to-[#d5ece5]">
      {/* Navbar - kept exactly as finalized */}
      <div className="sticky top-0 z-40 w-full px-3 sm:px-5 pt-2.5">
        <header
          className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between rounded-2xl border border-emerald-900/10 px-5 sm:px-7 backdrop-blur-md"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.48) 52%, rgba(255,255,255,0.06) 100%)",
          }}
        >
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="CardioPrognosis logo"
              className="h-9 w-9 rounded-lg object-contain"
            />
            <span className="text-xl font-bold tracking-tight text-[#0b252c]">
              Cardio<span className="text-[#1b8a63]">Prognosis</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-slate-700 sm:inline">
              Already have an account?
            </span>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-[#007a43] bg-white/70 px-4 py-2 text-sm font-semibold text-[#007a43] backdrop-blur-sm transition hover:bg-[#eaf6f0]"
            >
              <span>Login</span>
              <LogIn className="h-4 w-4" />
            </Link>
          </div>
        </header>
      </div>

      <main className="mx-auto grid min-h-[calc(100vh-84px)] w-full max-w-[1440px] items-center gap-10 px-6 py-8 lg:grid-cols-12 lg:px-8">
        {/* Left side */}
        <div className="hidden lg:col-span-5 lg:block lg:mr-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm border border-emerald-900/10 mb-6">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
            Create Your Free Account
          </div>

          <h1 className="text-4xl xl:text-5xl font-extrabold tracking-tight text-[#0b252c] leading-[1.12] mb-5">
            Track Your Heart Health{" "}
            <span className="text-[#1b8a63]">Smarter</span>
          </h1>

          <p className="text-base text-slate-700 leading-relaxed mb-8 max-w-md">
            Join CardioPrognosis to save prediction history, compare risk trends
            over time, and explore explainable AI insights.
          </p>

          <div className="space-y-4 max-w-md">
            <div className="flex items-start gap-3.5 rounded-2xl bg-white/75 p-4 border border-emerald-900/10 shadow-sm backdrop-blur-sm">
              <div className="rounded-xl bg-[#e3f3ed] p-2.5 text-[#1b8a63]">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0b252c]">
                  Save Prediction History
                </h3>
                <p className="text-sm text-slate-600">
                  Keep track of past assessments and monitor changes easily.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl bg-white/75 p-4 border border-emerald-900/10 shadow-sm backdrop-blur-sm">
              <div className="rounded-xl bg-[#e3f3ed] p-2.5 text-[#1b8a63]">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0b252c]">
                  Explainable AI Insights
                </h3>
                <p className="text-sm text-slate-600">
                  Understand which health factors influence your model results.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl bg-white/75 p-4 border border-emerald-900/10 shadow-sm backdrop-blur-sm">
              <div className="rounded-xl bg-[#e3f3ed] p-2.5 text-[#1b8a63]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0b252c]">
                  Private & Secure
                </h3>
                <p className="text-sm text-slate-600">
                  Your account data stays protected with secure authentication.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side: Spacious floating 3D tilt Create Account card */}
        <div
          className="w-full max-w-[680px] lg:col-span-7 lg:ml-auto"
          style={{ perspective: "1200px" }}
        >
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative overflow-hidden rounded-[28px] bg-white/95 p-7 sm:p-10 border border-emerald-900/10 backdrop-blur-sm will-change-transform"
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${tilt.active ? "-8px" : "0px"})`,
              transition: tilt.active
                ? "transform 85ms ease-out, box-shadow 180ms ease-out"
                : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease-out",
              boxShadow: tilt.active
                ? `${-tilt.rotateY * 2.4}px ${tilt.rotateX * 2.6 + 26}px 48px -12px rgba(6, 78, 59, 0.24)`
                : "0 24px 44px -16px rgba(6, 78, 59, 0.16)",
            }}
          >
            {/* Subtle cursor sheen */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: tilt.active ? 1 : 0,
                background: `radial-gradient(460px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.58), transparent 65%)`,
              }}
            />

            <div className="relative z-10">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-[#0b252c]">
                  Create Account
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                  Get started with CardioPrognosis in seconds.
                </p>
              </div>

              {error && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#1b8a63] focus:bg-white focus:ring-2 focus:ring-[#1b8a63]/20"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#1b8a63] focus:bg-white focus:ring-2 focus:ring-[#1b8a63]/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Password */}
                  <div>
                    <label
                      htmlFor="password"
                      className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="At least 6 characters"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-11 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#1b8a63] focus:bg-white focus:ring-2 focus:ring-[#1b8a63]/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Re-enter your password"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-11 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#1b8a63] focus:bg-white focus:ring-2 focus:ring-[#1b8a63]/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                        aria-label="Toggle confirm password visibility"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Terms checkbox */}
                <label className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#007a43] focus:ring-[#008a4b]"
                  />
                  <span>
                    I understand this is an educational prototype and not a
                    medical diagnostic tool.
                  </span>
                </label>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#007a43] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-[#006638] disabled:opacity-70 cursor-pointer"
                >
                  {loading ? "Creating Account..." : "Sign Up"}
                  {!loading && <ArrowRight className="h-5 w-5" />}
                </button>
              </form>

              {/* Divider */}
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-sm text-slate-500">or</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              {/* Continue with Google Button */}
              <button
                type="button"
                onClick={() => console.log("Continue with Google clicked")}
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm sm:text-base font-medium text-slate-900 shadow-sm transition hover:bg-slate-50 cursor-pointer"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                Continue with Google
              </button>

              {/* Terms & Privacy Policy */}
              <p className="mt-5 text-center text-xs sm:text-sm leading-relaxed text-slate-600">
                By signing up, you agree to our{" "}
                <Link
                  to="/terms"
                  className="font-medium text-[#008a4b] hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  className="font-medium text-[#008a4b] hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Signup;