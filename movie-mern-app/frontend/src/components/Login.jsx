import { useState } from "react";
import axios from "axios";

export default function Login({ setPage, setUser }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");

  const login = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/login", {
        username: u,
        password: p
      });

      setUser({ username: u });
      setPage("movies");
    } catch {
      alert("Invalid Login ❌");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input placeholder="Username" onChange={(e) => setU(e.target.value)} />
      <input type="password" onChange={(e) => setP(e.target.value)} />

      <button onClick={login}>Login</button>

      <p>
        No account?{" "}
        <button onClick={() => setPage("register")}>
          Register
        </button>
      </p>
    </div>
  );
}