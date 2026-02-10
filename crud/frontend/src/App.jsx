import { useState, useEffect } from "react";
import MovieApp from "./MovieApp";
import GlassInput from "./components/GlassInput";

export default function App() {
  const [user, setUser] = useState(null);
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = async () => {
    const res = await fetch("http://localhost:4000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: form.username,
        password: form.password
      })
    });
    if (!res.ok) return alert("Invalid credentials");
    const data = await res.json();
    setUser(data.user);
    localStorage.setItem("user", JSON.stringify(data.user));
  };

  const register = async () => {
    const res = await fetch("http://localhost:4000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    if (!res.ok) return alert("User already exists");
    const data = await res.json();
    setUser(data.user);
    localStorage.setItem("user", JSON.stringify(data.user));
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setForm({ username: "", email: "", password: "" });
  };


  if (!user) {
    return (
      <div className="
        min-h-screen flex items-center justify-center
        bg-gradient-to-br from-black via-slate-900 to-indigo-950
      ">
        <div className="
          w-full max-w-md p-10 rounded-3xl
          bg-white/5 backdrop-blur-xl
          border border-white/10
          shadow-[0_0_60px_rgba(99,102,241,0.15)]
        ">
          <h1 className="text-4xl font-bold text-center mb-2">
            🎬 FilmVault
          </h1>
          <p className="text-center text-slate-400 mb-8">
            Your personal cinematic archive
          </p>

          <div className="space-y-4">
            <GlassInput
              placeholder="Username"
              value={form.username}
              onChange={v => setForm({ ...form, username: v })}
            />

            {isRegister && (
              <GlassInput
                placeholder="Email"
                value={form.email}
                onChange={v => setForm({ ...form, email: v })}
              />
            )}

            <GlassInput
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={v => setForm({ ...form, password: v })}
            />
          </div>

          <button
            onClick={isRegister ? register : login}
            className="
              w-full mt-6 py-3 rounded-xl
              font-semibold text-lg
              bg-gradient-to-r from-indigo-500 to-violet-600
              hover:from-indigo-600 hover:to-violet-700
              shadow-lg hover:shadow-indigo-500/40
              transition
            "
          >
            {isRegister ? "Create Account" : "Sign In"}
          </button>

          <p
            onClick={() => setIsRegister(!isRegister)}
            className="
              mt-6 text-center text-slate-400
              cursor-pointer hover:text-white
              transition
            "
          >
            {isRegister
              ? "Already have an account? Sign in"
              : "New here? Create an account"}
          </p>
        </div>
      </div>
    );
  }

  
  return (
    <>
      <div className="
        flex justify-between items-center
        px-6 py-4
        bg-black/80 backdrop-blur
        border-b border-white/10
      ">
        <span className="text-slate-300">
          Welcome, <b className="text-white">{user.username}</b>
        </span>
        <button
          onClick={logout}
          className="
            px-4 py-2 rounded-lg
            bg-red-500/90 hover:bg-red-600
            text-black font-semibold
            transition
          "
        >
          Logout
        </button>
      </div>

      <MovieApp />
    </>
  );
}
