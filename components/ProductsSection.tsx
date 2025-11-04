'use client';

import { useState } from 'react';
import ProductCard from './ProductCard';

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState<'featured' | 'ending-soon' | 'new'>('featured');

  // Sample product data
  const products = [
    {
      id: 1,
      title: '2023 Tesla Model 3 Long Range',
      year: 2023,
      make: 'Tesla',
      model: 'Model 3',
      currentBid: 35000,
      estimatedValue: 42000,
      location: 'California',
      endTime: '2024-11-15T18:00:00',
      imageUrl: 'https://images.bid.cars/example1.jpg',
      status: 'Clean Title',
      mileage: 15000,
    },
    {
      id: 2,
      title: '2022 BMW X5 xDrive40i',
      year: 2022,
      make: 'BMW',
      model: 'X5',
      currentBid: 48000,
      estimatedValue: 55000,
      location: 'Texas',
      endTime: '2024-11-14T20:00:00',
      imageUrl: 'https://images.bid.cars/example2.jpg',
      status: 'Salvage',
      mileage: 22000,
    },
    {
      id: 3,
      title: '2021 Mercedes-Benz E-Class E 350',
      year: 2021,
      make: 'Mercedes-Benz',
      model: 'E-Class',
      currentBid: 38000,
      estimatedValue: 45000,
      location: 'Florida',
      endTime: '2024-11-16T15:00:00',
      imageUrl: 'https://images.bid.cars/example3.jpg',
      status: 'Clean Title',
      mileage: 18000,
    },
    {
      id: 4,
      title: '2023 Ford F-150 Lightning',
      year: 2023,
      make: 'Ford',
      model: 'F-150',
      currentBid: 52000,
      estimatedValue: 60000,
      location: 'New York',
      endTime: '2024-11-17T12:00:00',
      imageUrl: 'https://images.bid.cars/example4.jpg',
      status: 'Clean Title',
      mileage: 8000,
    },
    {
      id: 5,
      title: '2022 Audi Q7 Premium Plus',
      year: 2022,
      make: 'Audi',
      model: 'Q7',
      currentBid: 45000,
      estimatedValue: 52000,
      location: 'Georgia',
      endTime: '2024-11-14T19:00:00',
      imageUrl: 'https://images.bid.cars/example5.jpg',
      status: 'Clean Title',
      mileage: 20000,
    },
    {
      id: 6,
      title: '2023 Lexus RX 350',
      year: 2023,
      make: 'Lexus',
      model: 'RX',
      currentBid: 42000,
      estimatedValue: 48000,
      location: 'Pennsylvania',
      endTime: '2024-11-15T16:00:00',
      imageUrl: 'https://images.bid.cars/example6.jpg',
      status: 'Clean Title',
      mileage: 12000,
    },
  ];

  return (
    <section className="py-16">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h2 className="text-3xl font-bold">Available Auctions</h2>

          {/* Tabs */}
          <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('featured')}
              className={`px-4 py-2 rounded-md transition-colors ${
                activeTab === 'featured'
                  ? 'bg-white shadow-sm font-medium'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Featured
            </button>
            <button
              onClick={() => setActiveTab('ending-soon')}
              className={`px-4 py-2 rounded-md transition-colors ${
                activeTab === 'ending-soon'
                  ? 'bg-white shadow-sm font-medium'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Ending Soon
            </button>
            <button
              onClick={() => setActiveTab('new')}
              className={`px-4 py-2 rounded-md transition-colors ${
                activeTab === 'new'
                  ? 'bg-white shadow-sm font-medium'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              New Listings
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="btn-primary px-8 py-3">
            Load More Vehicles
          </button>
        </div>
      </div>
    </section>
  );
}
