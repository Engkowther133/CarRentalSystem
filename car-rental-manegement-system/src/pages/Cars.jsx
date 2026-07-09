import { useState, useMemo } from 'react';
import CarCard from '../components/CarCard';
import { MOCK_CARS, CAR_TYPES, TRANSMISSION_TYPES } from '../utils/constants';

export default function Cars() {
  const [filters, setFilters] = useState({
    type: 'All Types',
    transmission: 'All',
    minPrice: 20,
    maxPrice: 300,
    search: '',
  });
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  const filtered = useMemo(() => {
    return MOCK_CARS.filter((car) => {
      const matchType = filters.type === 'All Types' || car.type === filters.type;
      const matchTrans = filters.transmission === 'All' || car.transmission === filters.transmission;
      const matchPrice = car.pricePerDay >= filters.minPrice && car.pricePerDay <= filters.maxPrice;
      const matchSearch = !filters.search || car.name.toLowerCase().includes(filters.search.toLowerCase());
      return matchType && matchTrans && matchPrice && matchSearch;
    });
  }, [filters]);

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  const resetFilters = () => {
    setFilters({ type: 'All Types', transmission: 'All', minPrice: 20, maxPrice: 300, search: '' });
    setPage(1);
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Breadcrumb */}
      <div className="bg-[#0A0F1A] border-b border-[#232D42] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-sm text-gray-500">
          <span>Home</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-amber-400">Cars</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 shrink-0 space-y-6">
            <div className="bg-[#1A2235] border border-[#232D42] rounded-2xl p-5">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-semibold">Filter By</h3>
                <button onClick={resetFilters} className="text-amber-400 text-xs hover:text-amber-300 transition-colors">
                  Clear Filter
                </button>
              </div>

              {/* Search */}
              <div className="mb-5">
                <label className="text-gray-400 text-xs font-medium mb-2 block">Search</label>
                <input
                  type="text"
                  placeholder="Search cars..."
                  value={filters.search}
                  onChange={(e) => { setFilters((p) => ({ ...p, search: e.target.value })); setPage(1); }}
                  className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* Car Type */}
              <div className="mb-5">
                <label className="text-gray-400 text-xs font-medium mb-3 block uppercase tracking-wide">Car Type</label>
                <div className="space-y-2">
                  {CAR_TYPES.map((type) => (
                    <label key={type} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="radio"
                        name="type"
                        checked={filters.type === type}
                        onChange={() => { setFilters((p) => ({ ...p, type })); setPage(1); }}
                        className="w-3.5 h-3.5 accent-amber-500"
                      />
                      <span className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-5">
                <label className="text-gray-400 text-xs font-medium mb-3 block uppercase tracking-wide">Price Range</label>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                  <span>${filters.minPrice}</span>
                  <span>${filters.maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="300"
                  value={filters.maxPrice}
                  onChange={(e) => { setFilters((p) => ({ ...p, maxPrice: Number(e.target.value) })); setPage(1); }}
                  className="w-full accent-amber-500"
                />
              </div>

              {/* Transmission */}
              <div>
                <label className="text-gray-400 text-xs font-medium mb-3 block uppercase tracking-wide">Transmission</label>
                <div className="space-y-2">
                  {TRANSMISSION_TYPES.map((t) => (
                    <label key={t} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="radio"
                        name="transmission"
                        checked={filters.transmission === t}
                        onChange={() => { setFilters((p) => ({ ...p, transmission: t })); setPage(1); }}
                        className="w-3.5 h-3.5 accent-amber-500"
                      />
                      <span className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors">{t}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">
                Our Cars <span className="text-gray-500 font-normal text-base">({filtered.length} found)</span>
              </h2>
            </div>

            {paginated.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {paginated.map((car) => (
                    <CarCard key={car.id} car={car} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-10">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#232D42] text-gray-400 hover:border-amber-500 hover:text-amber-400 disabled:opacity-30 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                          p === page
                            ? 'bg-amber-500 text-gray-900'
                            : 'border border-[#232D42] text-gray-400 hover:border-amber-500 hover:text-amber-400'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#232D42] text-gray-400 hover:border-amber-500 hover:text-amber-400 disabled:opacity-30 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <svg className="w-16 h-16 text-gray-700 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-500 text-lg font-medium">No cars found</p>
                <p className="text-gray-600 text-sm mt-1 mb-4">Try adjusting your filters</p>
                <button onClick={resetFilters} className="text-amber-400 text-sm hover:text-amber-300 transition-colors">
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
