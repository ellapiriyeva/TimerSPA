import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#f0f0f0" }}>
      <Link to="/">Saat</Link>
      <Link to="/stopwatch">Saniyəölçən</Link>
      <Link to="/timer">Taymer</Link>
    </nav>
  );
}
