import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">
          😂 Joke Generator
        </h1>

        <div className="flex gap-4 items-center">
          <Link to="/">Home</Link>
          <Link to="/favorites">Favorites</Link>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;