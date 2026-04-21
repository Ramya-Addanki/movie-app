import { useState } from "react";
import axios from "axios";

export default function Register({ setPage }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");

  const register = async () => {
    await axios.post("http://localhost:5000/api/auth/register", {
      username: u,
      password: p
    });

    alert("Registered ✔");
    setPage("login");
  };

  return (
    <div>
      <h2>Register</h2>

      <input onChange={(e) => setU(e.target.value)} />
      <input type="password" onChange={(e) => setP(e.target.value)} />

      <button onClick={register}>Register</button>

      <p>
        Already user?{" "}
        <button onClick={() => setPage("login")}>
          Login
        </button>
      </p>
    </div>
  );
}