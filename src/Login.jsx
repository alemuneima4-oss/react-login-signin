import { useState } from "react";

export default function Login({ onSwitch, onLoginSuccess }) {
  const [identifier, setIdentifier] = useState(""); // email or phone
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    onLoginSuccess(identifier, password);
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Email or Phone Number"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>
        Don't have an account?{" "}
        <span className="link" onClick={onSwitch}>
          Sign Up
        </span>
      </p>
    </div>
  );
}