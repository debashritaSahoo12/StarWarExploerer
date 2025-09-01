import { useEffect, useState } from "react";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";

export default function Starships() {
  const [starships, setStarships] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetch("https://swapi.info/api/starships")
      .then((res) => res.json())
      .then((data) => {
        setStarships(data);
        setFiltered(data);
      });
  }, []);

  const handleSearch = (query) => {
    if (!query) return setFiltered(starships);
    const results = starships.filter((starship) =>
      starship.name.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(results);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Starships</h2>
       <SearchBar category="starships" onSearch={handleSearch} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <Card key={item.id} item={item} category="starships" />
        ))}
      </div>
    </div>
  );
}
