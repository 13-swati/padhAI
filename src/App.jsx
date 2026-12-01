import { useState } from "react";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const updateForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setMessage("Please enter your email and password.");
      return;
    }

    if (!isLogin) {
      if (!form.name.trim()) {
        setMessage("Please enter your full name.");
        return;
      }

      if (form.password !== form.confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }

      const users = JSON.parse(
        localStorage.getItem("padhai_users") || "[]"
      );

      if (users.some((user) => user.email === form.email)) {
        setMessage("An account with this email already exists.");
        return;
      }

      users.push({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      localStorage.setItem("padhai_users", JSON.stringify(users));
      localStorage.setItem("padhai_user", form.email);

      setMessage("Account created successfully! Welcome to PadhAI.");
    } else {
      const users = JSON.parse(
        localStorage.getItem("padhai_users") || "[]"
      );

      const user = users.find(
        (item) =>
          item.email === form.email &&
          item.password === form.password
      );

      if (!user) {
        setMessage("Invalid email or password.");
        return;
      }

      localStorage.setItem("padhai_user", user.email);
      setMessage(`Welcome back, ${user.name}!`);
    }
  };

  const switchMode = (login) => {
    setIsLogin(login);
    setMessage("");
    setForm({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <main className="landing-page">
      <nav className="navbar">
        <a className="logo" href="/">
          <span className="logo-icon">p</span>
          <span>padh<span className="logo-highlight">AI</span></span>
        </a>

        <div className="nav-tagline">
          Adaptive Learning, Powered by AI
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-label">
            ✨ LEARNING THAT UNDERSTANDS YOU
          </div>

          <h1>
            Built for the way
            <span> you learn.</span>
          </h1>

          <p>
            Your learning journey, personalized. Learn at your own
            pace with adaptive explanations, reading support, and
            focus-friendly tools.
          </p>

          <div className="hero-actions">
            <button
              className={!isLogin ? "tab-button active" : "tab-button"}
              onClick={() => switchMode(false)}
            >
              Sign Up
            </button>

            <button
              className={isLogin ? "tab-button active" : "tab-button"}
              onClick={() => switchMode(true)}
            >
              Log In
            </button>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-heading">
            <div className="auth-icon">✦</div>
            <h2>{isLogin ? "Welcome back!" : "Create your account"}</h2>
            <p>
              {isLogin
                ? "Continue your personalized learning journey."
                : "Start your personalized learning journey today."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={updateForm}
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={updateForm}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={updateForm}
                required
              />
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmPassword">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={form.confirmPassword}
                  onChange={updateForm}
                  required
                />
              </div>
            )}

            <button className="submit-button" type="submit">
              {isLogin ? "Log In" : "Create Account"}
              <span>→</span>
            </button>
          </form>

          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}

          <div className="auth-footer">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}
            <button onClick={() => switchMode(!isLogin)}>
              {isLogin ? "Sign up" : "Log in"}
            </button>
          </div>

          <div className="demo-note">
            <span>ⓘ</span>
            Demo sign-in: your account is saved only on this device.
          </div>
        </div>
      </section>

      <footer className="page-footer">
        <span>padhAI</span> · Learning without limits.
      </footer>
    </main>
  );
}

export default App;