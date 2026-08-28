import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Product Store</h2>

      <div>
        <Link to="/">Dashboard</Link>
      </div>
    </nav>
  );
}

export default Navbar;