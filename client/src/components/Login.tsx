import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SoftBackdrop from "./SoftBackdrop";

const Login = () => {
  const [state, setState] = useState("login");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <>
      <SoftBackdrop />

      <div className="min-h-screen flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.form
            key={state}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 220, damping: 25 }}
            className="w-full sm:w-87.5 text-center bg-white/6 border border-white/10 rounded-2xl px-8 backdrop-blur-xl shadow-2xl"
          >
            <h1 className="text-white text-3xl mt-10 font-medium">
              {state === "login" ? "Login" : "Sign up"}
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              Please sign in to continue
            </p>

            {/* Name */}
            {state !== "login" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center mt-6 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-pink-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  className="w-full bg-transparent text-white placeholder-white/60 outline-none"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </motion.div>
            )}

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center w-full mt-4 bg-white/5 ring-2 ring-white/10 focus-within:ring-pink-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all"
            >
              <input
                type="email"
                name="email"
                placeholder="Email id"
                className="w-full bg-transparent text-white placeholder-white/60 outline-none"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </motion.div>

            {/* Password */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center mt-4 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-pink-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all"
            >
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full bg-transparent text-white placeholder-white/60 outline-none"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </motion.div>

            <div className="mt-4 text-left">
              <button className="text-sm text-white-400 hover:underline">
                Forget password?
              </button>
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="mt-2 w-full h-11 rounded-full text-white bg-pink-600 hover:bg-pink-500 transition"
            >
              {state === "login" ? "Login" : "Sign up"}
            </motion.button>

            {/* Toggle */}
            <p
              onClick={() =>
                setState((prev) => (prev === "login" ? "register" : "login"))
              }
              className="text-gray-400 text-sm mt-3 mb-11 cursor-pointer"
            >
              {state === "login"
                ? "Don't have an account?"
                : "Already have an account?"}
              <span className="text-pink-400 hover:underline ml-1">
                click here
              </span>
            </p>
          </motion.form>
        </AnimatePresence>
      </div>
    </>
  );
};

export default Login;
