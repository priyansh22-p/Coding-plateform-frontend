import { useSelector } from "react-redux";
import { useEffect, useState, useMemo } from "react";
import axiosClient from "../utils/axiosClient";

export default function Profile() {
  const { user } = useSelector((state) => state.auth);
  const [solved, setSolved] = useState([]);
  const [totalProblems, setTotalProblems] = useState(0);

  useEffect(() => {
    async function fetchStats() {
      try {
        const solvedRes = await axiosClient.get("/problem/problemSolvedByUser");
        const allRes = await axiosClient.get("/problem/getAllProblem");

        setSolved(solvedRes.data || []);
        setTotalProblems(allRes.data.length || 0);
      } catch (err) {
        console.error("Profile stats error", err);
      }
    }
    fetchStats();
  }, []);

  /* ---------- STATS ---------- */
  const stats = useMemo(() => {
    const easy = solved.filter(p => p.difficulty === "easy").length;
    const medium = solved.filter(p => p.difficulty === "medium").length;
    const hard = solved.filter(p => p.difficulty === "hard").length;

    return {
      totalSolved: solved.length,
      easy,
      medium,
      hard,
    };
  }, [solved]);

  const progressPercent =
    totalProblems > 0
      ? Math.round((stats.totalSolved / totalProblems) * 100)
      : 0;

  return (
    <div className="
      min-h-screen p-6
      bg-gradient-to-b from-slate-50 to-slate-100
      dark:bg-gradient-to-b dark:from-slate-950 dark:to-slate-900
    ">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">

        {/* LEFT PANEL */}
        <div className="
          rounded-xl p-6
          bg-white/80 backdrop-blur
          border border-slate-200
          shadow-lg
          dark:bg-slate-900/70 dark:border-slate-700
        ">
          <h2 className="text-xl font-bold mb-1 text-slate-900 dark:text-slate-100">
            {user?.firstName}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {user?.email}
          </p>

          {/* Progress */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-1 text-slate-700 dark:text-slate-300">
              <span>Solved Progress</span>
              <span>{progressPercent}%</span>
            </div>

            <div className="w-full h-3 rounded-full overflow-hidden
              bg-slate-200 dark:bg-slate-700">
              <div
                className="
                  h-full transition-all duration-500
                  bg-gradient-to-r from-emerald-500 to-teal-500
                "
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p className="text-xs mt-2 text-slate-600 dark:text-slate-400">
              {stats.totalSolved} / {totalProblems} problems solved
            </p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="md:col-span-2 grid sm:grid-cols-3 gap-4">

          <StatCard title="Easy" count={stats.easy} color="bg-green-500" />
          <StatCard title="Medium" count={stats.medium} color="bg-yellow-500" />
          <StatCard title="Hard" count={stats.hard} color="bg-red-500" />

          {/* TOTAL */}
          <div className="
            sm:col-span-3 rounded-xl p-6
            bg-white/80 backdrop-blur
            border border-slate-200
            shadow-lg
            dark:bg-slate-900/70 dark:border-slate-700
          ">
            <h3 className="font-semibold mb-3 text-slate-900 dark:text-slate-100">
              Overall Stats
            </h3>

            <div className="flex justify-between text-sm text-slate-700 dark:text-slate-300">
              <span>Total Solved</span>
              <span>{stats.totalSolved}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-700 dark:text-slate-300 mt-1">
              <span>Total Problems</span>
              <span>{totalProblems}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ---------- STAT CARD ---------- */
function StatCard({ title, count, color }) {
  return (
    <div className="
      rounded-xl p-5
      bg-white/80 backdrop-blur
      border border-slate-200
      shadow-lg
      dark:bg-slate-900/70 dark:border-slate-700
    ">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </h4>
        <span className={`w-3 h-3 rounded-full ${color} shadow`} />
      </div>

      <p className="text-3xl font-bold mt-3 text-slate-900 dark:text-white">
        {count}
      </p>

      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
        Problems solved
      </p>
    </div>
  );
}
