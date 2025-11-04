'use client';

import { useState } from 'react';

export default function SearchSection() {
  const [filters, setFilters] = useState({
    make: '',
    model: '',
    yearFrom: '',
    yearTo: '',
    priceFrom: '',
    priceTo: '',
    location: '',
  });

  const makes = ['Acura', 'Audi', 'BMW', 'Chevrolet', 'Dodge', 'Ford', 'Honda', 'Jeep', 'Lexus', 'Mercedes-Benz', 'Nissan', 'Toyota', 'Volkswagen'];
  const locations = ['California', 'Florida', 'Texas', 'New York', 'Pennsylvania', 'Georgia', 'North Carolina'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search filters:', filters);
  };

  return (
    <section id="search" className="py-12 bg-gray-50">
      <div className="container-custom">
        <h2 className="text-3xl font-bold text-center mb-8">Find Your Perfect Vehicle</h2>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Make */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Make</label>
              <select
                value={filters.make}
                onChange={(e) => setFilters({ ...filters, make: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">All Makes</option>
                {makes.map(make => (
                  <option key={make} value={make}>{make}</option>
                ))}
              </select>
            </div>

            {/* Model */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Model</label>
              <input
                type="text"
                value={filters.model}
                onChange={(e) => setFilters({ ...filters, model: e.target.value })}
                placeholder="Any Model"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Year From */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Year From</label>
              <input
                type="number"
                value={filters.yearFrom}
                onChange={(e) => setFilters({ ...filters, yearFrom: e.target.value })}
                placeholder="2000"
                min="1980"
                max="2025"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Year To */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Year To</label>
              <input
                type="number"
                value={filters.yearTo}
                onChange={(e) => setFilters({ ...filters, yearTo: e.target.value })}
                placeholder="2025"
                min="1980"
                max="2025"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Price From */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price From ($)</label>
              <input
                type="number"
                value={filters.priceFrom}
                onChange={(e) => setFilters({ ...filters, priceFrom: e.target.value })}
                placeholder="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Price To */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price To ($)</label>
              <input
                type="number"
                value={filters.priceTo}
                onChange={(e) => setFilters({ ...filters, priceTo: e.target.value })}
                placeholder="100000"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <select
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full btn-primary py-2.5"
              >
                Search Vehicles
              </button>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
            <span className="text-sm text-gray-600 font-medium">Quick filters:</span>
            <button type="button" className="px-3 py-1 text-sm bg-gray-200 rounded-full hover:bg-primary hover:text-white transition-colors">
              Under $5,000
            </button>
            <button type="button" className="px-3 py-1 text-sm bg-gray-200 rounded-full hover:bg-primary hover:text-white transition-colors">
              Electric/Hybrid
            </button>
            <button type="button" className="px-3 py-1 text-sm bg-gray-200 rounded-full hover:bg-primary hover:text-white transition-colors">
              SUVs
            </button>
            <button type="button" className="px-3 py-1 text-sm bg-gray-200 rounded-full hover:bg-primary hover:text-white transition-colors">
              Luxury Cars
            </button>
            <button type="button" className="px-3 py-1 text-sm bg-gray-200 rounded-full hover:bg-primary hover:text-white transition-colors">
              Clean Title
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
