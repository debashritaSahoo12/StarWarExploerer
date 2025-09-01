import { useState, useRef } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const timeoutId = useRef(null);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    clearTimeout(timeoutId.current);
    timeoutId.current = setTimeout(() => {
      onSearch(value);
    }, 5); // debounce delay
  };

  return (
    <input
      className="border p-2 rounded w-full max-w-md my-4"
      placeholder="Search here...."
      value={query}
      onChange={handleChange}
    />
  );
}
