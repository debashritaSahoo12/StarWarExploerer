import { NavLink } from "react-router-dom";

let categories = [
  "films",
  "people",
  "planets",
  "species",
  "vehicles",
  "starships",
];

export default function Navbar(){
    return (
      <nav className="bg-gray-800 text-white px-6 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold">Stars War Explorer</h1>
        <div className="flex gap-4">
          {categories.map((ele) => (
            <NavLink
              key={ele}
              to={`/${ele}`}
              className={({ isActive }) =>
                isActive ? "underline text-blue-400" : ""
              }
            >
              {ele}
            </NavLink>
          ))}
        </div>
      </nav>
    );
}
