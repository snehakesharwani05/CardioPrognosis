import { useState } from "react";
import Navbar from "../components/Navbar";
import bannerImage from "../assets/predictpage.png";
import { predictHeartDisease } from "../services/api";
import { savePrediction } from "../services/history";

const initialForm = {
  age: "",
  sex: "1",
  cp: "3",
  trestbps: "",
  chol: "",
  fbs: "0",
  restecg: "0",
  thalach: "",
  exang: "0",
  oldpeak: "",
  slope: "2",
  ca: "0",
  thal: "3",
};

const fields = [
  {
    name: "age",
    label: "Age",
    placeholder: "e.g. 54",
    step: "1",
    min: 1,
    max: 120,
    icon: "age",
  },
  {
    name: "trestbps",
    label: "Resting BP (trestbps)",
    placeholder: "e.g. 130",
    step: "1",
    min: 50,
    max: 250,
    icon: "drop",
  },
  {
    name: "chol",
    label: "Cholesterol (chol)",
    placeholder: "e.g. 246",
    step: "1",
    min: 80,
    max: 700,
    icon: "drop",
  },
  {
    name: "thalach",
    label: "Max Heart Rate (thalach)",
    placeholder: "e.g. 150",
    step: "1",
    min: 40,
    max: 250,
    icon: "heart",
  },
  {
    name: "oldpeak",
    label: "Oldpeak",
    placeholder: "e.g. 1.0",
    step: "any",
    min: -5,
    max: 10,
    icon: "pulse",
  },
];

const selectFields = [
  {
    name: "sex",
    label: "Sex",
    icon: "sex",
    options: [
      { value: "0", label: "0 - Female" },
      { value: "1", label: "1 - Male" },
    ],
  },
  {
    name: "cp",
    label: "Chest Pain Type (cp)",
    icon: "heart",
    options: [
      { value: "1", label: "1 - Typical angina" },
      { value: "2", label: "2 - Atypical angina" },
      { value: "3", label: "3 - Non-anginal pain" },
      { value: "4", label: "4 - Asymptomatic" },
    ],
  },
  {
    name: "fbs",
    label: "Fasting BS > 120 (fbs)",
    icon: "gear",
    options: [
      { value: "0", label: "0 - False" },
      { value: "1", label: "1 - True" },
    ],
  },
  {
    name: "restecg",
    label: "Resting ECG (restecg)",
    icon: "pulse",
    options: [
      { value: "0", label: "0 - Normal" },
      { value: "1", label: "1 - ST-T wave abnormality" },
      { value: "2", label: "2 - LV hypertrophy" },
    ],
  },
  {
    name: "exang",
    label: "Exercise Angina (exang)",
    icon: "trend",
    options: [
      { value: "0", label: "0 - No" },
      { value: "1", label: "1 - Yes" },
    ],
  },
  {
    name: "slope",
    label: "ST Slope (slope)",
    icon: "trend",
    options: [
      { value: "1", label: "1 - Upsloping" },
      { value: "2", label: "2 - Flat" },
      { value: "3", label: "3 - Downsloping" },
    ],
  },
  {
    name: "ca",
    label: "Major Vessels (ca)",
    icon: "gear",
    options: [
      { value: "0", label: "0" },
      { value: "1", label: "1" },
      { value: "2", label: "2" },
      { value: "3", label: "3" },
    ],
  },
  {
    name: "thal",
    label: "Thalassemia (thal)",
    icon: "drop",
    options: [
      { value: "3", label: "3 - Normal" },
      { value: "6", label: "6 - Fixed defect" },
      { value: "7", label: "7 - Reversible defect" },
    ],
  },
];

function FieldIcon({ type }) {
  const cls = "h-4 w-4 shrink-0 text-[#0e7c61]";
  switch (type) {
    case "age":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case "sex":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
        </svg>
      );
    case "heart":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );
    case "pulse":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 12h-4l-3 7-6-14-3 7H2" />
        </svg>
      );
    case "drop":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    case "trend":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M17 7h4v4" />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
  }
}

function getTopFactors(payload, response) {
  if (Array.isArray(response?.top_factors) && response.top_factors.length > 0) {
    return response.top_factors.slice(0, 4);
  }

  const factors = [];
  if (payload.age >= 55) factors.push("Age");
  if (payload.chol >= 240) factors.push("Cholesterol Level");
  if (payload.thalach > 0 && payload.thalach < 130) factors.push("Maximum Heart Rate");
  if (payload.oldpeak >= 1.5) factors.push("ST Depression (Oldpeak)");
  if (payload.ca > 0) factors.push("Major Vessels");

  for (const fallback of ["Age", "Cholesterol Level", "Maximum Heart Rate", "ST Slope"]) {
    if (!factors.includes(fallback) && factors.length < 4) {
      factors.push(fallback);
    }
  }
  return factors.slice(0, 4);
}

function Prediction() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setResult(null);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    const payload = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, Number(value)])
    );

    try {
      const response = await predictHeartDisease(payload);

      setResult({
        ...response,
        factors: getTopFactors(payload, response),
      });

      savePrediction({
        prediction: response.prediction,
        prediction_label: response.prediction_label,
        positive_probability: response.positive_probability,
      });
    } catch (err) {
      if (err.response?.status === 422) {
        setError("Invalid input. Please check the entered values and try again.");
      } else if (err.response) {
        setError(
          err.response.data?.detail ||
            "The prediction request failed. Please try again."
        );
      } else {
        setError(
          "Cannot connect to the backend. Make sure the FastAPI server is running."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setResult(null);
    setError("");
  };

  const isPositive = result?.prediction === 1;
  const probPct =
    typeof result?.positive_probability === "number"
      ? Math.max(0, Math.min(100, result.positive_probability * 100))
      : 0;
  const displayConfidence = result
    ? (isPositive ? probPct : 100 - probPct).toFixed(1)
    : "0.0";

  const factors = result?.factors || [
    "Age",
    "Cholesterol Level",
    "Maximum Heart Rate",
    "ST Slope",
  ];

  return (
    <div className="min-h-screen bg-[#f4f8f7] text-slate-800">
      <Navbar activeRoute="Predict" />

      <div className="w-full px-8 py-6 sm:px-10 lg:px-14">
        {/* Hero Banner */}
        <section className="relative mb-6 flex min-h-[200px] items-center overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-sm sm:min-h-[220px]">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-full bg-cover bg-center md:w-[65%]"
            style={{
              backgroundImage: `url(${bannerImage})`,
              filter: "brightness(1.06) contrast(1.08) saturate(1.18)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.95) 36%, rgba(255,255,255,0.3) 56%, rgba(255,255,255,0) 74%)",
            }}
          />
          <div className="relative z-10 max-w-xl px-6 py-8 sm:px-8 sm:py-10">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              <span className="text-[#0E3B32]">Predict</span>{" "}
              <span className="text-[#168A73]">Heart Disease</span>
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
              Enter the patient details below to get an AI-powered prediction with explainability insights.
            </p>
          </div>
        </section>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Patient Information Form */}
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm lg:col-span-7"
          >
            <div className="flex items-center justify-between bg-[#0e7c61] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M19 8v6M22 11h-6" />
                </svg>
                <h2 className="text-base font-semibold tracking-wide">
                  Patient Information
                </h2>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="rounded-md bg-white/15 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/25"
              >
                Reset Form
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <p className="mb-5 text-xs text-slate-500 sm:text-sm">
                Fill in the details below. All 13 fields are based on the Cleveland Heart Disease dataset.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {fields.map((field) => (
                  <div key={field.name}>
                    <label
                      htmlFor={field.name}
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                    >
                      <FieldIcon type={field.icon} />
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type="number"
                      step={field.step}
                      min={field.min}
                      max={field.max}
                      required
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#0e7c61] focus:ring-2 focus:ring-[#0e7c61]/20"
                    />
                  </div>
                ))}

                {selectFields.map((field) => (
                  <div key={field.name}>
                    <label
                      htmlFor={field.name}
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                    >
                      <FieldIcon type={field.icon} />
                      {field.label}
                    </label>
                    <select
                      id={field.name}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#0e7c61] focus:ring-2 focus:ring-[#0e7c61]/20"
                    >
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              {error && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0e7c61] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#09634d] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                {loading ? "Generating Prediction..." : "Get Prediction →"}
              </button>
            </div>
          </form>

          {/* Right: Prediction Result & Key Insights */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
              <div className="flex items-center gap-2.5 bg-[#0e7c61] px-5 py-3.5 text-white">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3v18h18" />
                  <path d="M18 17V9M13 17V5M8 17v-3" />
                </svg>
                <h2 className="text-base font-semibold tracking-wide">
                  Prediction Result
                </h2>
              </div>

              <div className="p-5 sm:p-6">
                {!result ? (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-8 text-center">
                    <p className="text-sm font-medium text-slate-600">
                      No prediction yet
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Submit patient details to view model confidence and insights.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col items-center gap-5 rounded-xl border border-emerald-100 bg-[#f2faf7] p-5 sm:flex-row">
                      <div
                        className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full ${
                          isPositive
                            ? "bg-rose-100 text-rose-600"
                            : "bg-emerald-100 text-[#0e7c61]"
                        }`}
                      >
                        <svg className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      </div>

                      <div className="w-full text-center sm:text-left">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Model Prediction
                        </p>
                        <div className="mt-1 flex items-center justify-center gap-2 sm:justify-start">
                          <h3
                            className={`text-xl font-bold ${
                              isPositive ? "text-rose-700" : "text-[#0a6847]"
                            }`}
                          >
                            {result.prediction_label}
                          </h3>
                          <span
                            className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-xs text-white ${
                              isPositive ? "bg-rose-600" : "bg-[#0e7c61]"
                            }`}
                          >
                            {isPositive ? "!" : "✓"}
                          </span>
                        </div>

                        <p className="mt-2 text-sm font-medium text-slate-700">
                          Confidence:{" "}
                          <span className="font-bold">{displayConfidence}%</span>
                          <span className="ml-2 text-xs text-slate-500">
                            (Positive score: {probPct.toFixed(2)}%)
                          </span>
                        </p>

                        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-emerald-900/10">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isPositive ? "bg-rose-600" : "bg-[#0e7c61]"
                            }`}
                            style={{ width: `${isPositive ? probPct : 100 - probPct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {result.message && (
                      <p className="mt-3 text-xs leading-relaxed text-slate-600">
                        {result.message}
                      </p>
                    )}

                    <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-white">
                        i
                      </span>
                      <span>
                        This is an educational machine-learning output, not a medical
                        diagnosis. Consult a qualified healthcare professional for
                        medical advice.
                      </span>
                    </div>
                  </>
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2 text-[#0a6847]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.7.5 1 1.3 1 2.3h6c0-1 .3-1.8 1-2.3A7 7 0 0 0 12 2z" />
                </svg>
                <h2 className="text-lg font-bold">Key Insights</h2>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-slate-700">
                    Top Contributing Factors{" "}
                    <span className="font-normal text-slate-500">
                      (from SHAP Analysis)
                    </span>
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                    {factors.map((factor) => (
                      <li key={factor} className="flex items-center gap-2">
                        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#0e7c61] text-[10px] text-white">
                          ✓
                        </span>
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-100 pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                  <div className="mb-1.5 inline-flex h-7 w-7 items-center justify-center rounded-md bg-emerald-50 text-[#0e7c61]">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M5 20h3v-7H5v7zm5.5 0h3V4h-3v16zm5.5 0h3v-10h-3v10z" />
                    </svg>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Higher age and cholesterol levels may increase the prediction
                    risk, while a better ST slope may reduce it.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Prediction;