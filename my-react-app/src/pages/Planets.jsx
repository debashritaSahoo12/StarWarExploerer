import { useEffect, useState } from "react";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";

export default function Planets() {
  const [planets, setPlanets] = useState([]);
 const [filtered, setFiltered] = useState([]);
  useEffect(() => {
    fetch("https://swapi.info/api/planets")
      .then((res) => res.json())
      .then((data)=>{
        setPlanets(data)
        setFiltered(data)
      });
  }, []);

  const handleSearch = (query) => {
    if (!query) return setFiltered(planets);
    const results = planets.filter((planet) =>
      planet.name.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(results);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Planets</h2>
       <SearchBar category="planets" onSearch={handleSearch} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((planet) => (
          <Card key={planet.id} item={planet} category="planets" />
        ))}
      </div>
    </div>
  );
}
