"use client";
import React from "react";

interface SearchFormProps {
  query: string;
  setQuery: (q: string) => void;
  handleSearch: (e: React.FormEvent<HTMLFormElement>) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ query, setQuery, handleSearch }) => (
  <form
    onSubmit={handleSearch}
    className="relative px-2 flex items-center gap-0.5 py-0.3 mt-2 focus:border-[#5044E5] border border-gray-900 h-12 w-[90%] md:w-xl rounded-[9px] bg-white text-black"
  >
    <input
      type="text"
      name="query"
      placeholder="search blogs"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="border-none outline-none focus-none h-full absolute left-2 w-40 max-w-50 md:w-80 md:max-w-80 lg:w-115 lg:max-w-110"
    />
    <button
      type="submit"
      className="px-6 py-2 bg-[#5044E5] text-white text-sm rounded-[9px] absolute right-1"
    >
      Search
    </button>
  </form>
);

export default SearchForm;