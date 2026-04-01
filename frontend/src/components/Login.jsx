import React, { useState } from "react"; // ✅ added useState
import Footer from "./Footer.jsx";
import Logo from "./Logo.jsx";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  // ✅ NEW STATES
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // ✅ TEMP USER (replace later with backend)
  // const userData = {
  //   username: "admin",
  //   password: "123456",
  //   role: "admin"
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: username,
          password: password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // ✅ SAVE SESSION
        localStorage.setItem("user", JSON.stringify(data.user_details));

        navigate("/dashboard");
      } else {
        setError(data.message || "Login failed");
      }

    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white font-sans selection:bg-cyan-500/20">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-gray-900/80 backdrop-blur border-b border-slate-700/60 sticky top-0 z-50">
        
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-lg font-semibold tracking-tight">
            Mventory<span className="text-cyan-400">.</span>
          </span>
        </div>

        <ul className="hidden md:flex items-center gap-8 text-sm text-slate-400 font-medium">
          <li className="hover:text-white transition cursor-pointer">
            Support
          </li>
          <li className="hover:text-white transition cursor-pointer">
            Documentation
          </li>
        </ul>

      </nav>

      {/* Main Section */}
      <main className="flex-1 flex items-center justify-center px-6 py-16">

        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div className="hidden lg:flex flex-col justify-center">

            <div className="flex items-center gap-4 mb-10">
              <Logo />
              <h1 className="text-3xl font-bold tracking-tight">
                Mventory
              </h1>
            </div>

            <h2 className="text-4xl font-semibold leading-tight text-white">
              Inventory Management
              <br />
              for Modern Businesses
            </h2>

            <p className="mt-6 text-slate-400 max-w-md text-lg leading-relaxed">
              A powerful dashboard designed to manage inventory, track stock,
              and streamline your business operations efficiently.
            </p>

            <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
              <span>Secure System</span>
              <span>Real-time Monitoring</span>
              <span>Enterprise Ready</span>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex justify-center lg:justify-end">

            <div className="w-full max-w-md">

              {/* Login Card */}
              <div className="bg-slate-800/90 backdrop-blur border border-slate-700 rounded-2xl p-10">

                {/* Header */}
                <div className="mb-10">
                  <h1 className="text-3xl font-semibold tracking-tight">
                    Sign in
                  </h1>

                  <p className="text-sm text-slate-400 mt-2">
                    Access the inventory management dashboard
                  </p>
                </div>

                {/* ❌ ERROR MESSAGE */}
                {error && (
                  <div className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                    {error}
                  </div>
                )}

                {/* Form */}
                <form className="space-y-6" onSubmit={handleSubmit}>

                  {/* Username */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Username
                    </label>

                    <input
                      type="text"
                      placeholder="username.example"
                      value={username} // ✅ bind
                      onChange={(e) => setUsername(e.target.value)} // ✅ update
                      className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-sm
                      text-white placeholder:text-slate-500
                      focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500
                      transition"
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Password
                    </label>

                    <input
                      type="password"
                      placeholder="••••••••"
                      value={password} // ✅ bind
                      onChange={(e) => setPassword(e.target.value)} // ✅ update
                      className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-sm
                      text-white placeholder:text-slate-500
                      focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500
                      transition"
                    />
                  </div>

                  {/* Options */}
                  <div className="flex items-center justify-between text-sm">

                    <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                      <input type="checkbox" className="accent-cyan-500" />
                      Stay signed in
                    </label>

                    <a
                      href="#"
                      className="text-cyan-400 hover:text-cyan-300 transition"
                    >
                      Reset password
                    </a>

                  </div>

                  {/* Button */}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-cyan-500 text-white font-semibold text-sm
                    hover:bg-cyan-400 active:scale-[0.98] transition duration-200"
                  >
                    Enter Dashboard
                  </button>

                </form>

                {/* Bottom */}
                <div className="mt-8 pt-6 border-t border-slate-700/60 text-center">

                  <p className="text-sm text-slate-500">
                    Need access?{" "}
                    <a
                      href="#"
                      className="text-cyan-400 hover:text-cyan-300 font-medium transition"
                    >
                      Contact Administrator
                    </a>
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default Login;