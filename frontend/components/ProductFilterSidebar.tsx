'use client';

import React from 'react';

export default function ProductFilterSidebar({ categories, selectedCategory, onSelectCategory, sortOptions, sortBy, onSort }) {
  return (
    <aside className="bg-white border rounded-lg py-2 px-3 max-w-xs w-full shadow-sm mb-4">
      <div className="text-sm font-semibold text-orange-700 mb-2 flex items-center gap-1">
        <span>🔎</span>Filters
      </div>
      <div className="mb-3">
        <div className="font-normal text-gray-700 mb-1">Categories</div>
        <ul className="space-y-1 text-sm">
          {categories.map(cat => (
            <li key={cat}>
              <button
                onClick={() => onSelectCategory(cat)}
                className={`w-full text-left px-2 py-1 rounded ${
                  selectedCategory === cat ? 'bg-orange-100 font-bold text-orange-700' : 'hover:bg-orange-50'
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-2">
        <label className="block mb-1 text-xs text-gray-500">Sort By</label>
        <select
          value={sortBy}
          onChange={e => onSort(e.target.value)}
          className="w-full border rounded px-1 py-1 text-xs"
        >
          {sortOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </aside>
  );
}