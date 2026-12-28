
import { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import {
  Activity,
  HeartPulse,
  ClipboardList,
  TrendingUp,
  Trash2,
} from "lucide-react";

import {
  getPredictionHistory,
  clearPredictionHistory,
} from "../services/history";

const COLORS = ["#0d9488", "#f59e0b"];

function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <Icon className="text-teal-700" size={22} />
      </div>

      <h2 className="mt-3 text-3xl font-bold text-slate-900">
        {value}
      </h2>

      <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
    </div>
  );
}

function Dashboard() {
  const [history, setHistory] = useState([]);

  const loadHistory = () => {
    setHistory(getPredictionHistory());
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const total = history.length;

  const positive = history.filter(
    (item) => item.prediction === 1
  ).length;

  const negative = total - positive;

  const averageScore = useMemo(() => {
    if (!total) return "—";

    const average =
      history.reduce(
        (sum, item) => sum + item.positive_probability,
        0
      ) / total;

    return `${(average * 100).toFixed(1)}%`;
  }, [history, total]);

  const pieData = [
    { name: "Negative label", value: negative },
    { name: "Positive label", value: positive },
  ];

  const dailyData = useMemo(() => {
    const grouped = {};

    history.forEach((item) => {
      const day = new Date(item.date).toLocaleDateString(
        "en-IN",
        { day: "2-digit", month: "short" }
      );

      grouped[day] = (grouped[day] || 0) + 1;
    });

    return Object.entries(grouped)
      .map(([date, predictions]) => ({
        date,
        predictions,
      }))
      .reverse();
  }, [history]);

  const handleClear = () => {
    if (
      window.confirm("Clear all locally stored prediction history?")
    ) {
      clearPredictionHistory();
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <p className="font-semibold uppercase tracking-widest text-teal-700">
            CardioPredict
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Prediction Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Overview of locally stored model predictions.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Predictions"
            value={total}
            subtitle="Locally stored predictions"
            icon={ClipboardList}
          />

          <StatCard
            title="Positive Labels"
            value={positive}
            subtitle="Model predicted class 1"
            icon={HeartPulse}
          />

          <StatCard
            title="Negative Labels"
            value={negative}
            subtitle="Model predicted class 0"
            icon={Activity}
          />

          <StatCard
            title="Average Positive Score"
            value={averageScore}
            subtitle="Average model output score"
            icon={TrendingUp}
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Prediction Distribution
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Distribution of locally stored model labels.
            </p>

            {total > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={95}
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-[300px] items-center justify-center text-slate-400">
                No prediction data available yet.
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Prediction Activity
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Number of predictions by date.
            </p>

            {total > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar
                    dataKey="predictions"
                    fill="#0d9488"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-[300px] items-center justify-center text-slate-400">
                No activity data available yet.
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Recent Predictions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your latest 50 locally stored predictions.
              </p>
            </div>

            <button
              onClick={handleClear}
              disabled={total === 0}
              className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-40"
            >
              <Trash2 size={16} />
              Clear History
            </button>
          </div>

          {total > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-3">Date</th>
                    <th className="p-3">Prediction</th>
                    <th className="p-3">Positive Score</th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b last:border-0"
                    >
                      <td className="p-3">
                        {new Date(item.date).toLocaleString()}
                      </td>

                      <td className="p-3">
                        {item.prediction_label}
                      </td>

                      <td className="p-3">
                        {(item.positive_probability * 100).toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="py-12 text-center text-slate-400">
              No predictions yet. Run a prediction to populate your dashboard.
            </p>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          These charts summarize model outputs, not clinical heart-disease prevalence or medical risk.
        </p>

      </div>
    </div>
  );
}

export default Dashboard;
