import { useEffect, useState } from "react";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [filtered, setFiltered] = useState([]);
  
  useEffect(() => {
    fetch("https://swapi.info/api/vehicles")
      .then((res) => res.json())
      .then((data) => {
        setVehicles(data);
        setFiltered(data);
      });
  }, []);

    const handleSearch = (query) => {
      if (!query) return setFiltered(vehicles);
      const results = vehicles.filter((vehicle) =>
        vehicle.name.toLowerCase().includes(query.toLowerCase())
      );
      setFiltered(results);
    };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Vehicles</h2>
       <SearchBar category="vehicles" onSearch={handleSearch} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <Card key={item.id} item={item} category="vehicles" />
        ))}
      </div>
    </div>
  );
}
