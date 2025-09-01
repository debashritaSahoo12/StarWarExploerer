import { useEffect, useState } from "react";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";

export default function Films() {
  const [films, setFilms] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetch("https://swapi.info/api/films")
      .then((res) => res.json())
      .then((data) => {
        setFilms(data);
        setFiltered(data);
      });
  }, []);

  const handleSearch = (query) => {
    if (!query) return setFiltered(films);
    const results = films.filter((film) =>
      film.title.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(results);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Films</h2>
      <SearchBar category="films" onSearch={handleSearch} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((film) => (
          <Card key={film.id} item={film} category="films" />
        ))}
      </div>
    </div>
  );
}
