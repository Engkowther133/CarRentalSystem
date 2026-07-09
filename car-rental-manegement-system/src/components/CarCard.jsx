import { useState } from 'react';
import { Link } from 'react-router-dom';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? 'text-amber-400' : 'text-gray-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function CarCard({ car }) {
  const [wishlist, setWishlist] = useState(false);

  return (
    <div className="group bg-[#1A2235] border border-[#232D42] rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/5">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[16/9]">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=600';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <button
          onClick={() => setWishlist(!wishlist)}
          className="absolute top-3 right-3 w-8 h-8 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors hover:bg-black/60"
        >
          <svg
            className={`w-4 h-4 transition-colors ${wishlist ? 'text-red-400 fill-red-400' : 'text-white'}`}
            fill={wishlist ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
        {!car.available && (
          <div className="absolute bottom-3 left-3 bg-red-500/90 text-white text-xs font-medium px-2.5 py-1 rounded-full">
            Unavailable
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-white font-semibold text-base leading-tight">{car.name}</h3>
            <p className="text-gray-500 text-xs mt-0.5">{car.type}</p>
          </div>
          <div className="text-right">
            <p className="text-amber-400 font-bold text-lg">${car.pricePerDay}</p>
            <p className="text-gray-600 text-xs">/day</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 mb-3">
          <StarRating rating={car.rating} />
          <span className="text-gray-400 text-xs">{car.rating}</span>
          {car.reviews && <span className="text-gray-600 text-xs">({car.reviews})</span>}
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', label: `${car.seats} Seats` },
            { icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', label: car.transmission?.slice(0, 4) || 'Auto' },
            { icon: 'M13 10V3L4 14h7v7l9-11h-7z', label: car.fuelType?.slice(0, 6) || 'Gas' },
          ].map((spec, i) => (
            <div key={i} className="flex flex-col items-center gap-1 bg-[#141B2D] rounded-lg py-2 px-1">
              <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={spec.icon} />
              </svg>
              <span className="text-gray-400 text-xs">{spec.label}</span>
            </div>
          ))}
        </div>

        <Link
          to={`/cars/${car.id}`}
          className={`block w-full text-center py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            car.available
              ? 'bg-amber-500 hover:bg-amber-400 text-gray-900'
              : 'bg-[#141B2D] text-gray-600 cursor-not-allowed pointer-events-none'
          }`}
        >
          {car.available ? 'Rent Now' : 'Unavailable'}
        </Link>
      </div>
    </div>
  );
}
