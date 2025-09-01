import { useEffect, useState } from "react";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";

export default function Species() {
  const [species, setSpecies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  useEffect(() => {
    fetch("https://swapi.info/api/species")
      .then((res) => res.json())
      .then((data) => {
        setSpecies(data);
        setFiltered(data);
      });
  }, []);

  const handleSearch = (query) => {
    if (!query) return setFiltered(species);
    const results = species.filter((specie) =>
      specie.name.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(results);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Species</h2>
        <SearchBar category="species" onSearch={handleSearch} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <Card key={item.id} item={item} category="species" />
        ))}
      </div>
    </div>
  );
}
