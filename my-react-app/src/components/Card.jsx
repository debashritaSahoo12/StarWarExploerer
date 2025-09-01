import { useNavigate } from "react-router-dom";

export default function Card({ item, category }) {
  const navigate = useNavigate();
  const name = item.title || item.name;

  return (
    <div
      onClick={() => navigate(`/${category}/${item.id}`)}
      className="border p-4 rounded shadow cursor-pointer hover:bg-gray-100"
    >
      <h2 className="font-bold text-lg">{name}</h2>
      {item.director && <p>Director: {item.director}</p>}
      {item.release_date && <p>Release Date: {item.release_date}</p>}
    </div>
  );
}
