'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface ProductCardProps {
  product: {
    id: number;
    title: string;
    year: number;
    make: string;
    model: string;
    currentBid: number;
    estimatedValue: number;
    location: string;
    endTime: string;
    imageUrl: string;
    status: string;
    mileage: number;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const calculateTimeLeft = () => {
      const endTime = new Date(product.endTime).getTime();
      const now = new Date().getTime();
      const difference = endTime - now;

      if (difference <= 0) {
        setTimeLeft('Ended');
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h`);
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m`);
      } else {
        setTimeLeft(`${minutes}m`);
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [product.endTime]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Link href={`/lot/${product.id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
        {/* Image */}
        <div className="relative aspect-[4/3] bg-gray-200">
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            {/* Placeholder for image */}
            <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>

          {/* Status Badge */}
          <div className="absolute top-2 left-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              product.status === 'Clean Title'
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {product.status}
            </span>
          </div>

          {/* Time Left */}
          <div className="absolute top-2 right-2">
            <span className="px-3 py-1 bg-red-500 text-white rounded-full text-xs font-semibold">
              ⏰ {timeLeft}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {product.title}
          </h3>

          {/* Details */}
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {product.location}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              {product.mileage.toLocaleString()} mi
            </span>
          </div>

          {/* Pricing */}
          <div className="border-t border-gray-200 pt-3">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-gray-500 mb-1">Current Bid</p>
                <p className="text-2xl font-bold text-primary">{formatCurrency(product.currentBid)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 mb-1">Est. Value</p>
                <p className="text-sm font-medium text-gray-700">{formatCurrency(product.estimatedValue)}</p>
              </div>
            </div>
          </div>

          {/* Bid Button */}
          <button className="w-full mt-4 bg-primary text-white py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors">
            Place Bid
          </button>
        </div>
      </div>
    </Link>
  );
}
