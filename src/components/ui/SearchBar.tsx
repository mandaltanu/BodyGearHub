"use client";

import React from "react";

type Props = {
  search: string;
  minPrice: string;
  maxPrice: string;
  onSearchChange: (val: string) => void;
  onMinPriceChange: (val: string) => void;
  onMaxPriceChange: (val: string) => void;
  dark?: boolean;
};

const SearchBar: React.FC<Props> = ({
  search,
  minPrice,
  maxPrice,
  onSearchChange,
  onMinPriceChange,
  onMaxPriceChange,
  dark = false,
}) => {
  return (
    <div className="w-full flex flex-col sm:flex-row gap-3 mb-6">
      
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className={`flex-1 p-2 border rounded-lg ${
          dark ? "bg-gray-900 text-white border-gray-700" : "bg-white text-black"
        }`}
      />

      
      <input
        type="number"
        placeholder="Min Price"
        value={minPrice}
        onChange={(e) => onMinPriceChange(e.target.value)}
        className={`w-32 p-2 border rounded-lg ${
          dark ? "bg-gray-900 text-white border-gray-700" : "bg-white text-black"
        }`}
      />

     
      <input
        type="number"
        placeholder="Max Price"
        value={maxPrice}
        onChange={(e) => onMaxPriceChange(e.target.value)}
        className={`w-32 p-2 border rounded-lg ${
          dark ? "bg-gray-900 text-white border-gray-700" : "bg-white text-black"
        }`}
      />
    </div>
  );
};

export default SearchBar;
