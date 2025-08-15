"use client";

import { useState } from 'react';
import { tools } from '@/lib/tools';
import Link from 'next/link';

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<typeof tools>([]);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);
    if (term.length > 1) {
      const filteredTools = tools.filter((tool) =>
        tool.name.toLowerCase().includes(term.toLowerCase())
      );
      setResults(filteredTools);
    } else {
      setResults([]);
    }
  };

  return (
    <section className="py-12">
      <div className="relative max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Search for a tool..."
          value={searchTerm}
          onChange={handleSearch}
          className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-full focus:outline-none focus:border-blue-500"
        />
        {results.length > 0 && (
          <ul className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg">
            {results.map((tool) => (
              <li key={tool.slug}>
                <Link href={`/tools/${tool.slug}`} className="block px-6 py-3 hover:bg-gray-100">
                    {tool.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default SearchBar;
