import { Outlet, Link } from "react-router-dom";
import "../App.css";     // ← YOU MUST ADD THIS

export default function Layout() {
  return (
    <>
      <header></header>

      <nav>
        <ul className="navlist">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/register">Register</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/help">Help</Link></li>
        </ul>
      </nav>

      <div className="container">
        <aside className="sidebar">
          <label className="search">Search</label>
          <input type="text" className="search" />
        </aside>

        <section className="maincontent">
          <Outlet />
        </section>
      </div>
    </>
  );
}
