import { useEffect, useState } from "react";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";

export default function People() {
  const [people, setPeople] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetch("https://swapi.info/api/people")
      .then((res) => res.json())
      .then((data) => {
        setPeople(data);
        setFiltered(data);
      });
  }, []);

  const handleSearch = (query) => {
    if (!query) return setFiltered(people);
    const results = people.filter((person) =>
      person.name.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(results);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">People</h2>
      <SearchBar category="people" onSearch={handleSearch} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((person) => (
          <Card key={person.id} item={person} category="people" />
        ))}
      </div>
    </div>
  );
}
