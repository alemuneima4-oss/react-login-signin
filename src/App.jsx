import { useState, useEffect } from "react";
import Login from "./Login";
import Signup from "./Signup";
import Welcome from "./Welcome";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(""); // store logged-in name

  // Load users from localStorage
  const [usersData, setUsersData] = useState(() => {
    const storedUsers = localStorage.getItem("usersData");
    return storedUsers ? JSON.parse(storedUsers) : [];
  });

  const switchForm = () => setIsLogin(!isLogin);

  const handleLoginSuccess = (identifier, password) => {
    const existingUser = usersData.find(
      (u) => (u.email === identifier || u.phone === identifier) && u.password === password
    );
    if (!existingUser) {
      alert("Invalid email/phone or password! Please try again.");
      return;
    }
    setUser(existingUser.fullName);
    setIsAuthenticated(true);
  };

  const handleSignupSuccess = (newUser) => {
    // Check if email or phone already exists
    const duplicate = usersData.find(
      (u) => u.email === newUser.email || u.phone === newUser.phone
    );
    if (duplicate) {
      alert("Email or phone already exists!");
      return;
    }

    const updatedUsers = [...usersData, newUser];
    setUsersData(updatedUsers);
    localStorage.setItem("usersData", JSON.stringify(updatedUsers));

    setUser(newUser.fullName);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setUser("");
    setIsAuthenticated(false);
    setIsLogin(true);
  };

  if (isAuthenticated) {
    return <Welcome user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="app-container">
      {isLogin ? (
        <Login onSwitch={switchForm} onLoginSuccess={handleLoginSuccess} />
      ) : (
        <Signup onSwitch={switchForm} onSignupSuccess={handleSignupSuccess} />
      )}
    </div>
  );
}

export default App;