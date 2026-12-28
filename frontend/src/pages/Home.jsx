import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  BarChart3,
  ArrowRight,
  TrendingUp,
  Lightbulb,
  ShieldCheck,
  Rocket,
  Users,
  Target,
  BarChart2,
  Heart,
  HeartPulse,
  Database,
  Brain,
  CheckCircle2,
  Star,
  Clock,
  ExternalLink,
} from "lucide-react";
import Navbar from "../components/Navbar";
import heroImg from "../assets/homebackground.jpeg";
import footerLogo from "../assets/footerlogo.png";

function GitHubIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C8 9.76 8.5 9.25 8.5 8.62C8.48 7.97 8 7.48 7.24 7.48C6.48 7.48 6 7.97 6 8.62C6 9.25 6.47 9.76 7.21 9.76H7.23ZM17.88 17.34V13.68C17.88 11.72 16.83 10.81 15.43 10.81C14.3 10.81 13.8 11.43 13.52 11.87V10.67H11.3C11.33 11.29 11.3 17.34 11.3 17.34H13.52V13.62C13.52 13.42 13.53 13.22 13.59 13.08C13.75 12.68 14.11 12.27 14.72 12.27C15.51 12.27 15.83 12.87 15.83 13.75V17.34H17.88Z" />
    </svg>
  );
}

const featureCards = [
  {
    title: "Accurate Predictions",
    description: "Powered by a Random Forest model with 95%+ accuracy.",
    icon: TrendingUp,
  },
  {
    title: "Explainable AI",
    description: "Understand key factors with SHAP visualizations.",
    icon: Lightbulb,
  },
  {
    title: "Trusted & Secure",
    description: "Your data is processed securely with privacy in mind.",
    icon: ShieldCheck,
  },
  {
    title: "Easy to Use",
    description: "Get instant heart disease risk assessment.",
    icon: Rocket,
  },
];

const statsItems = [
  { value: "303", label: "Patients Analyzed", icon: Users },
  { value: "95%+", label: "Model Accuracy", icon: Target },
  { value: "28", label: "Key Features", icon: BarChart2 },
  { value: "100%", label: "Explainable Results", icon: Heart },
];

const howItWorksSteps = [
  {
    step: "1",
    title: "Enter Your Details",
    description: "Provide basic health information",
    icon: Database,
  },
  {
    step: "2",
    title: "Our Model Analyzes",
    description: "Advanced ML processes your data",
    icon: Brain,
  },
  {
    step: "3",
    title: "Get Results",
    description: "View prediction and understand key factors",
    icon: CheckCircle2,
  },
];

const keyFeatures = [
  {
    line1: "Heart Disease",
    line2: "Prediction",
    icon: HeartPulse,
  },
  {
    line1: "Model Insights",
    line2: "& Visualizations",
    icon: BarChart2,
  },
  {
    line1: "Explainable AI",
    line2: "(SHAP)",
    icon: Lightbulb,
  },
  {
    line1: "Prediction",
    line2: "History",
    icon: Clock,
  },
  {
    line1: "User-Friendly",
    line2: "Interface",
    icon: ShieldCheck,
  },
];

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-[#f3faf8]">
      <Navbar
        activeRoute="Home"
        onNavigate={(_label, href) => {
          if (_label === "About") {
            const el = document.getElementById("about");
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
              return;
            }
          }

          const routeMap = {
            Home: "/",
            Predict: "/prediction",
            Insights: "/dashboard",
            History: "/dashboard",
            About: "/about",
          };
          const target = routeMap[_label] || href;
          if (target?.startsWith("/")) {
            navigate(target);
          }
        }}
        onDashboardClick={() => navigate("/dashboard")}
      />

      {/* Hero Section */}
      <main className="relative w-full min-h-[calc(100vh-76px)] overflow-hidden flex items-center bg-[#f3faf8] pb-16 lg:pb-20">
        {/* Right-side image with smooth alpha mask fade (no hard middle line) */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[68%]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 22%, black 52%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 22%, black 52%)",
          }}
        >
          <img
            src={heroImg}
            alt="AI Heart Disease Prediction"
            className="h-full w-full object-cover object-[65%_center]"
          />
        </div>

        {/* Bottom fade so the hero blends cleanly into the lower section */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              "linear-gradient(to bottom, rgba(243,250,248,0) 0%, #f3faf8 100%)",
          }}
        />

        {/* Subtle mobile readability overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[#f3faf8]/70 lg:hidden" />

        {/* Left column content - shifted slightly left */}
        <div className="relative z-10 w-full px-6 sm:px-8 lg:pl-8 xl:pl-10 lg:pr-10 py-14 lg:py-20">
          <div className="max-w-[740px]">
            {/* Pill Badge */}
            

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-[3.85rem] xl:text-[4.5rem] font-extrabold tracking-tight text-[#0b252c] leading-[1.08] mb-6">
              <span className="block sm:whitespace-nowrap">
                Predict Heart Disease
              </span>
              <span className="block">
                with <span className="text-[#1b8a63]">Confidence</span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl lg:text-[1.28rem] text-slate-700 leading-relaxed mb-10 max-w-[580px]">
              CardioPrognosis uses advanced Machine Learning and SHAP
              explainability to help you understand heart disease risk, backed
              by data-driven insights.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-5">
              <Link
                to="/prediction"
                className="inline-flex items-center gap-3 rounded-full bg-[#0d4a3a] px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-md hover:bg-[#09362a] transition-all"
              >
                <Activity className="h-5 w-5" />
                Start Prediction
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-3 rounded-full bg-white/95 px-8 py-4 text-base sm:text-lg font-semibold text-[#0b252c] border border-emerald-800/35 shadow-sm hover:bg-white transition-all"
              >
                <BarChart3 className="h-5 w-5 text-[#1b8a63]" />
                Explore Insights
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Lower Sections */}
      <div
        id="about"
        className="relative z-20 mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 sm:px-8 lg:px-10 pt-6 pb-16 space-y-10"
      >
        {/* 4 Transparent Floating Feature Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {featureCards.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-2xl bg-white/20 backdrop-blur-md px-6 py-5 shadow-[0_14px_34px_rgba(11,37,44,0.08)] border border-emerald-900/15 ring-1 ring-inset ring-white/55 hover:bg-white/35 hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#19a974] to-[#0f766e] text-white shadow-sm">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-[1.05rem] font-bold text-[#0b252c] leading-snug">
                  {title}
                </h2>
                <p className="mt-1 text-sm text-slate-700 leading-snug">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Stats Strip */}
        <section className="rounded-2xl bg-[#dff3ec] border border-emerald-900/10 px-6 py-7 shadow-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 divide-y lg:divide-y-0 lg:divide-x divide-emerald-900/10">
            {statsItems.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-4 pt-4 lg:pt-0 lg:px-4 first:pt-0"
              >
                <Icon
                  className="h-9 w-9 shrink-0 text-[#0d6e4f]"
                  strokeWidth={2.2}
                />
                <div>
                  <div className="text-2xl sm:text-[1.75rem] font-extrabold text-[#0b252c] leading-none">
                    {value}
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-slate-700">
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="pt-4">
          <div className="text-center mb-9">
            <h2 className="text-3xl sm:text-[2.1rem] font-extrabold tracking-tight text-[#0b252c]">
              How It Works
            </h2>
            <p className="mt-2 text-base sm:text-lg text-slate-600">
              Get insights about your heart health in just a few simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-4 lg:gap-3">
            {howItWorksSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <React.Fragment key={item.step}>
                  <div className="relative flex items-center gap-4 rounded-2xl bg-[#e4f5ef] border border-emerald-900/10 px-6 py-6 shadow-sm">
                    {/* Numbered Pill Badge on Top Edge */}
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-[#169c6c] text-xs font-bold text-white shadow">
                      {item.step}
                    </span>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[#0d6e4f]">
                      <Icon className="h-8 w-8" strokeWidth={2} />
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#0b252c] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {idx < howItWorksSteps.length - 1 && (
                    <ArrowRight className="mx-auto h-5 w-5 text-slate-600 rotate-90 lg:rotate-0" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </section>

        {/* Key Features Section */}
        <section className="pt-2">
          <div className="rounded-2xl bg-white/85 backdrop-blur-sm border border-emerald-900/10 px-6 py-6 sm:px-8 sm:py-7 shadow-[0_12px_30px_rgba(11,37,44,0.06)]">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e6f6f0] text-[#149365]">
                  <Star className="h-4 w-4 fill-[#149365]" />
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0b252c]">
                  Key Features
                </h2>
              </div>
              <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-emerald-800/70">
                Platform Capabilities
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-0 lg:divide-x lg:divide-emerald-900/10">
              {keyFeatures.map(({ line1, line2, icon: Icon }, index) => (
                <div
                  key={`${line1}-${line2}`}
                  className={`group flex items-center gap-3.5 rounded-xl lg:rounded-none bg-[#f3faf8]/80 lg:bg-transparent px-4 py-3.5 lg:py-2 transition-colors hover:bg-[#e8f6f1]/80 ${
                    index === 0
                      ? "lg:pr-5 lg:pl-0"
                      : index === keyFeatures.length - 1
                        ? "lg:pl-5 lg:pr-0"
                        : "lg:px-5"
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e3f5ee] text-[#0d6e4f] ring-1 ring-emerald-900/10 transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                  <div className="text-sm font-semibold text-[#0b252c] leading-snug">
                    <span className="block">{line1}</span>
                    <span className="block text-slate-600 font-medium">
                      {line2}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="mt-auto w-full bg-[#0b4a37] text-white">
        <div className="flex w-full flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-5 xl:px-6">
          {/* Brand + Tagline (further left) */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight"
            >
              <img
                src={footerLogo}
                alt="CardioPrognosis logo"
                className="h-10 w-10 object-contain mix-blend-screen"
              />
              <span>
                Cardio<span className="text-[#34d399]">Prognosis</span>
              </span>
            </Link>
            <span className="hidden h-5 w-px bg-white/30 sm:inline-block" />
            <p className="text-sm italic text-emerald-100/90">
              Smarter Insights for a Healthier Tomorrow
            </p>
          </div>

          {/* Links + Social Icons (further right) */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-3 text-sm font-medium text-emerald-50/90"
            >
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="hover:text-white transition-colors"
              >
                About
              </a>
              <span className="text-white/30">|</span>
              <Link to="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span className="text-white/30">|</span>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/snehakesharwani05"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-emerald-100/85 hover:text-white transition-colors"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/sneha-kesharwani05"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-emerald-100/85 hover:text-white transition-colors"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <Link
                to="/dashboard"
                aria-label="Open Dashboard"
                className="text-emerald-100/85 hover:text-white transition-colors"
              >
                <ExternalLink className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;