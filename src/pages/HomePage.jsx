import { useEffect, useState, useMemo, useCallback } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axiosClient from '../utils/axiosClient';
import { logoutUser } from '../authSlice';
import {
  Search,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  ShoppingCart,
  Star,
} from 'lucide-react';

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ difficulty: 'all', tag: 'all', status: 'all' });
  const [page, setPage] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const perPage = 12;

  // Theme toggle
  const [theme, setTheme] = useState(() => {
    try {
      return (localStorage.getItem('nexus_theme') || 'light').toLowerCase();
    } catch (e) {
      return 'light';
    }
  });
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    // Debug helpers: set body background and log changes to confirm toggle runs
    try {
      document.body.style.background = theme === 'dark' ? '#0f172a' : '#f8fafc';
      console.log('Theme changed to', theme, 'html class:', root.className);
    } catch (e) { /* ignore */ }
    try { localStorage.setItem('nexus_theme', theme); } catch(e) { /* ignore */ }
  }, [theme]);

  // Fetch problems + solved list
  const fetchProblems = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get('/problem/getAllProblem');
      setProblems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load problems', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSolved = useCallback(async () => {
    if (!user) return setSolvedProblems([]);
    try {
      const { data } = await axiosClient.get('/problem/problemSolvedByUser');
      setSolvedProblems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load solved problems', err);
    }
  }, [user]);

  useEffect(() => {
    fetchProblems();
    fetchSolved();
  }, [fetchProblems, fetchSolved]);

  const handleLogout = () => {
    dispatch(logoutUser());
    setSolvedProblems([]);
  };

  const allTags = useMemo(() => {
    const set = new Set();
    problems.forEach((p) => {
      if (Array.isArray(p.tags)) p.tags.forEach((t) => set.add(t));
      else if (p.tags) set.add(p.tags);
    });
    return Array.from(set);
  }, [problems]);

  const filteredProblems = useMemo(() => {
    const q = (search || '').trim().toLowerCase();
    return problems.filter((p) => {
      if (filters.difficulty !== 'all' && (p.difficulty || '').toLowerCase() !== filters.difficulty) return false;
      if (filters.tag !== 'all') {
        const tags = Array.isArray(p.tags) ? p.tags : (p.tags ? [p.tags] : []);
        if (!tags.map((t) => t.toLowerCase()).includes(filters.tag)) return false;
      }
      if (filters.status === 'solved') {
        if (!solvedProblems.some((s) => s._id === p._id)) return false;
      }
      if (!q) return true;
      return (
        (p.title || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.tags || '').toString().toLowerCase().includes(q)
      );
    });
  }, [problems, solvedProblems, filters, search]);

  const totalPages = Math.max(1, Math.ceil(filteredProblems.length / perPage));
  const visible = filteredProblems.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages, page]);

  const getDifficultyBadgeColor = (difficulty) => {
    const d = (difficulty || '').toLowerCase();
    if (d === 'easy') return 'badge-success';
    if (d === 'medium') return 'badge-warning';
    if (d === 'hard') return 'badge-error';
    return 'badge-neutral';
  };

  // Courses Data
  const courses = [
    { name: 'JS Mastery', price: '$29', color: 'from-amber-400 to-yellow-500' },
    { name: 'React Essentials', price: '$39', color: 'from-indigo-500 to-blue-600' },
    { name: 'Bootstrap Basics', price: '$19', color: 'from-pink-500 to-rose-600' },
    { name: 'SQL Pro Course', price: '$25', color: 'from-teal-500 to-emerald-600' },
    { name: 'Data Structures in C++', price: '$35', color: 'from-purple-500 to-violet-600' },
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-200 text-slate-800 dark:from-neutral-900 dark:via-gray-900 dark:to-slate-800 dark:text-slate-100"
      style={{
        background: theme === 'dark'
          ? 'linear-gradient(to bottom, #0f172a, #111827, #0f172a)'
          : 'linear-gradient(to bottom, #f9fafb, #f3f4f6, #eef2f7)'
      }}
    >
      {/* Header */}
      {/* Header */}
<header
  className={`${
    theme === 'dark'
      ? 'bg-transparent shadow-sm text-slate-100'
      : 'bg-white/90 shadow-md border-b border-gray-200 text-slate-900'
  } sticky top-0 z-20 backdrop-blur-sm`}
>
  <div className="container mx-auto px-4 py-3">
    {/* Row 1: Logo + Actions */}
    <div className="flex items-center justify-between">
      <NavLink to="/" className="flex items-center gap-3">
        <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-400">
          CodeVanta <span className="text-amber-400">· Learn</span>
        </div>
      </NavLink>

      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          className={`btn btn-ghost ${
            theme === 'dark' ? 'text-slate-100' : 'text-slate-900'
          }`}
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun /> : <Moon />}
        </button>

        {/* Profile */}
        <div className="dropdown dropdown-end">
          <button
            tabIndex={0}
            className={`btn btn-ghost gap-2 ${
              theme === 'dark' ? 'text-slate-100' : 'text-slate-900'
            }`}
          >
            <User />
            <span className="hidden sm:inline">
              {user?.firstName || 'Guest'}
            </span>
          </button>

          <ul
            tabIndex={0}
            className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-44"
          >
            {user ? (
              <>
                <li>
                  <NavLink to="/profile">Profile</NavLink>
                </li>
                {user.role === 'admin' && (
                  <li>
                    <NavLink to="/admin">Admin</NavLink>
                  </li>
                )}
                <li>
                  <button
                    onClick={handleLogout}
                    className="text-red-600 flex items-center gap-2"
                  >
                    <LogOut /> Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <NavLink to="/login">Login</NavLink>
                </li>
                <li>
                  <NavLink to="/register">Register</NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>

    {/* Row 2: Search (mobile full width, desktop unchanged) */}
    <div className="mt-3 sm:mt-0 sm:flex sm:justify-center">
      <div className="relative w-full sm:w-64">
        <Search className="absolute left-3 top-2.5 text-slate-600 dark:text-slate-400" />
        <input
          aria-label="Search problems"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search title, tags..."
          className="pl-10 w-full rounded-lg px-3 py-2 bg-gray-50 text-slate-800 placeholder-slate-400 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 dark:bg-slate-300/40 dark:text-slate-100 dark:placeholder-slate-400 dark:border-slate-700 dark:focus:ring-emerald-300"
        />
      </div>
    </div>
  </div>
</header>


      {/* Premium Courses Section */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold mb-4">Premium Courses</h2>
        <div className="flex lg:overflow-x-auto overflow-x-auto space-x-4 pb-3 snap-x snap-mandatory">
          {courses.map((c, i) => (
            <div
              key={i}
              className={`min-w-[250px] snap-center flex-shrink-0 p-4 rounded-2xl shadow-lg bg-gradient-to-r ${c.color} text-white lg:min-w-[280px]`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">{c.name}</h3>
                <ShoppingCart className="text-white/90" />
              </div>
              <p className="text-sm mt-2 text-white/90">Structured lessons, projects, mentorship</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-lg font-semibold text-white">{c.price}</span>
                <button
                  onClick={() => navigate('/courses')}
                  className="bg-white text-slate-900 font-semibold py-1 px-3 rounded-md shadow"
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 pb-6">
        <div className="grid sm:grid-cols-3 gap-4 bg-white dark:bg-slate-800 rounded-lg p-4 shadow">
          <select
            className="select select-bordered bg-gray-50 text-slate-800 border-gray-200 dark:bg-slate-700/30 dark:text-slate-100 dark:border-slate-700"
            value={filters.status}
            onChange={(e) => {
              setFilters((f) => ({ ...f, status: e.target.value }));
              setPage(1);
            }}
          >
            <option value="all">All Problems</option>
            <option value="solved">Solved</option>
          </select>

          <select
            className="select select-bordered bg-gray-50 text-slate-800 border-gray-200 dark:bg-slate-700/30 dark:text-slate-100 dark:border-slate-700"
            value={filters.difficulty}
            onChange={(e) => {
              setFilters((f) => ({ ...f, difficulty: e.target.value }));
              setPage(1);
            }}
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            className="select select-bordered bg-gray-50 text-slate-800 border-gray-200 dark:bg-slate-700/30 dark:text-slate-100 dark:border-slate-700"
            value={filters.tag}
            onChange={(e) => {
              setFilters((f) => ({ ...f, tag: e.target.value }));
              setPage(1);
            }}
          >
            <option value="all">All Tags</option>
            {allTags.map((t) => (
              <option key={t} value={t.toLowerCase()}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Problems Grid */}
      <main className="container mx-auto px-4 pb-10">
        <div className="grid grid-cols-1 gap-4 max-w-4xl mx-auto">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-200 dark:bg-slate-800/60 p-6 rounded-2xl shadow h-36 w-full" />
            ))
          ) : visible.length === 0 ? (
            <div className="col-span-full bg-gray-50 dark:bg-slate-800/60 p-6 rounded-2xl shadow text-center border border-gray-200 dark:border-slate-700">
              <div className="text-lg font-medium mb-2 text-slate-800 dark:text-slate-100">No problems found</div>
              <div className="text-sm text-slate-600 dark:text-slate-300">
                Try changing filters or search terms.
              </div>
            </div>
          ) : (
            visible.map((problem) => {
              const isSolved = solvedProblems.some((s) => s._id === problem._id);
              const tags = Array.isArray(problem.tags) ? problem.tags : problem.tags ? [problem.tags] : [];
              return (
                <article
                  key={problem._id}
                  className="bg-white dark:bg-slate-800/60 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition p-6 flex flex-col justify-between border border-gray-200 dark:border-slate-700 w-full md:p-6 lg:p-8"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <NavLink
                        to={`/problem/${problem._id}`}
                        className="text-lg font-semibold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400"
                      >
                        {problem.title}
                      </NavLink>
                      {isSolved && <span className="badge badge-success">Solved</span>}
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-400 mt-2 line-clamp-3">
                      {problem.description}
                    </p>
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      <span className={`badge ${getDifficultyBadgeColor(problem.difficulty)}`}>
                        {problem.difficulty || 'N/A'}
                      </span>
                      {tags.map((t) => (
                        <span key={t} className="badge badge-ghost">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-end">
                    <div className="flex gap-2">
                      <NavLink to={`/problem/${problem._id}`} className="btn btn-sm btn-outline text-slate-800 border-gray-300 dark:text-slate-100 dark:border-slate-700">
                        View
                      </NavLink>
                      <NavLink to={`/problem/${problem._id}`} className="bg-amber-300 hover:bg-amber-400 text-slate-800 font-semibold py-1 px-3 rounded-md shadow">
                        Solve
                      </NavLink>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-slate-600 dark:text-slate-300">
            Showing {filteredProblems.length} results
          </div>
          <div className="flex items-center gap-2">
            <button
              className="btn btn-sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              <ChevronLeft />
            </button>
            <div className="px-3">
              {page} / {totalPages}
            </div>
            <button
              className="btn btn-sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default HomePage;
