export default function Welcome({ user, onLogout }) {
  return (
    <div className="welcome-container">
      <h2>Welcome, {user}!</h2>
      <p>You are successfully logged in.</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}