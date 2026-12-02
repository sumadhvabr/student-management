"use client";

export default function SearchBar({ search, setSearch }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by name or USN..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}