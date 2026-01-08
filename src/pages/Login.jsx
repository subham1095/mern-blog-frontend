import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";
// const { login } = useAuth();

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success("Logged in successfully!");
      navigate("/"); // go home
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.btn}>
          Login
        </button>

        <div style={{ marginTop: 10 }}>
          <a href="/register">Don't have an account? Register</a>
        </div>

        {/* Social Login */}
        <div style={{ marginTop: 20 }}>
          <a href="http://localhost:5000/api/auth/google" style={styles.social}>
            Login with Google
          </a>
          <a href="http://localhost:5000/api/auth/facebook" style={styles.social}>
            Login with Facebook
          </a>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "80vh",
  },
  card: {
    width: 350,
    padding: 30,
    display: "flex",
    flexDirection: "column",
    borderRadius: 8,
    border: "1px solid #ddd",
  },
  input: {
    margin: "8px 0",
    padding: 10,
    fontSize: 16,
  },
  btn: {
    padding: 10,
    backgroundColor: "#1e88e5",
    color: "#fff",
    border: "none",
    marginTop: 10,
    fontSize: 16,
    cursor: "pointer",
  },
  social: {
    display: "block",
    margin: "6px 0",
    color: "#1e88e5",
    textDecoration: "none",
    fontWeight: "bold",
  },
};
