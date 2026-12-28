import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API = "http://localhost:3002";

function SignUp({ isLogin = false }) {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (!isLogin) await axios.post(`${API}/signup`, form);
      await axios.post(`${API}/login`, form, { withCredentials: true });
      window.location.href = "http://localhost:3001"; // dashboard
    } catch (err) {
      setError(err.response?.data?.message || "Check Your username or password");
    }
  };

  const fields = isLogin
    ? ["username", "password"]
    : ["username", "email", "password"];

  return (
    <div
      className="d-flex justify-content-center align-items-center bg-light px-3 py-5"
      style={{ minHeight: "70vh" }}
    >
      <div
        className="card border-0 shadow p-4 w-100"
        style={{ maxWidth: "400px" }}
      >
        <h3 className="text-center mb-1">
          {isLogin ? "Login to Your Account" : "Create your account"}
        </h3>
        <p className="text-center text-muted mb-4">
          {isLogin ? "Welcome back" : "It takes less than a minute"}
        </p>

        <form onSubmit={handleSubmit}>
          {fields.map((field) => (
            <div className="form-floating mb-3" key={field}>
              <input
                id={field}
                className="form-control"
                type={field === "username" ? "text" : field}
                name={field}
                placeholder={field}
                value={form[field]}
                onChange={handleChange}
                required
              />
              <label htmlFor={field} className="text-capitalize">
                {field}
              </label>
            </div>
          ))}
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <button className="btn btn-primary w-100 py-2">
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          <Link
            to={isLogin ? "/signup" : "/login"}
            className="text-decoration-none"
          >
            {isLogin ? "Create a new account" : "Already account exist? Login"}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
