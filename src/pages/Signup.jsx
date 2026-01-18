import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, NavLink } from "react-router";
import { registerUser } from "../authSlice";

const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3"),
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is too weak"),
});

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  useEffect(() => {
    if (isAuthenticated) navigate("/");
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-neutral-900 via-gray-900 to-slate-800 text-slate-100 relative overflow-hidden">
      {/* ===== Signup Card ===== */}
      <div className="w-full sm:w-96 max-w-md mx-4 sm:mx-0 bg-slate-800/60 backdrop-blur-lg border border-slate-700 shadow-2xl rounded-2xl p-6 sm:p-8 z-10">
        <h2 className="text-2xl font-bold text-center mb-6 text-amber-400">
          Create Account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* First Name */}
          <div>
            <label className="block mb-2 text-sm font-medium text-slate-200">
              First Name
            </label>
            <input
              type="text"
              placeholder="John"
              className={`w-full px-4 py-3 rounded-lg bg-slate-700/40 border border-slate-700 placeholder-slate-400 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-300 ${
                errors.firstName ? "border-red-400" : ""
              }`}
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="text-red-300 text-sm mt-1">{errors.firstName.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-slate-200">
              Email
            </label>
            <input
              type="email"
              placeholder="john@example.com"
              className={`w-full px-4 py-3 rounded-lg bg-slate-700/40 border border-slate-700 placeholder-slate-400 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-300 ${
                errors.emailId ? "border-red-400" : ""
              }`}
              {...register("emailId")}
            />
            {errors.emailId && (
              <p className="text-red-300 text-sm mt-1">{errors.emailId.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-slate-200">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className={`w-full px-4 py-3 rounded-lg bg-slate-700/40 border border-slate-700 placeholder-slate-400 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-300 pr-10 ${
                  errors.password ? "border-red-400" : ""
                }`}
                {...register("password")}
              />
              <button
                type="button"
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-amber-300 hover:text-amber-200 transition"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-300 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-amber-400 text-slate-900 font-bold py-3 rounded-full shadow-md hover:brightness-105 transition transform hover:scale-[1.02] ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        {/* Login Link */}
        <div className="text-center mt-6 text-white/80">
          <p>
            Already have an account?{" "}
            <NavLink
              to="/login"
              className="text-amber-300 font-semibold hover:underline hover:text-amber-200"
            >
              Login
            </NavLink>
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-center text-red-300 mt-4 font-medium">{error}</p>
        )}
      </div>
    </div>
  );
}

export default Signup;
