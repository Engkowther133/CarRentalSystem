import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MOCK_CARS } from '../utils/constants';
import { formatCurrency, calculateRentalDays } from '../utils/helpers';
import Button from '../components/Button';
import Modal from '../components/Modal';
import CarCard from '../components/CarCard';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className={`w-4 h-4 ${s <= Math.round(rating) ? 'text-amber-400' : 'text-gray-700'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const car = MOCK_CARS.find((c) => c.id === Number(id));

  const [bookingForm, setBookingForm] = useState({ pickupDate: '', returnDate: '', pickupLocation: '' });
  const [modalOpen, setModalOpen] = useState(false);
  const [booked, setBooked] = useState(false);

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-2xl font-bold text-white mb-2">Car not found</p>
          <Link to="/cars" className="text-amber-400 hover:text-amber-300 transition-colors">Browse all cars</Link>
        </div>
      </div>
    );
  }

  const days = calculateRentalDays(bookingForm.pickupDate, bookingForm.returnDate);
  const total = days * car.pricePerDay;

  const handleBooking = (e) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate('/login'); return; }
    setModalOpen(true);
  };

  const confirmBooking = () => {
    setBooked(true);
    setModalOpen(false);
  };

  const relatedCars = MOCK_CARS.filter((c) => c.id !== car.id && c.type === car.type).slice(0, 3);

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Breadcrumb */}
      <div className="bg-[#0A0F1A] border-b border-[#232D42] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <Link to="/cars" className="hover:text-amber-400 transition-colors">Cars</Link>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-amber-400">{car.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Car Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-video">
              <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-amber-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">{car.type}</span>
              </div>
            </div>

            {/* Details */}
            <div className="bg-[#1A2235] border border-[#232D42] rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-white">{car.name}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <StarRating rating={car.rating} />
                    <span className="text-gray-400 text-sm">{car.rating}</span>
                    <span className="text-gray-600 text-sm">({car.reviews} reviews)</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-amber-400">${car.pricePerDay}</p>
                  <p className="text-gray-500 text-sm">per day</p>
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-6">{car.description}</p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Seats', value: car.seats, icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
                  { label: 'Transmission', value: car.transmission, icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
                  { label: 'Fuel Type', value: car.fuelType, icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
                  { label: 'Mileage', value: car.mileage, icon: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7' },
                ].map((spec) => (
                  <div key={spec.label} className="bg-[#141B2D] rounded-xl p-4 text-center">
                    <svg className="w-5 h-5 text-amber-500 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={spec.icon} />
                    </svg>
                    <p className="text-white text-sm font-semibold">{spec.value}</p>
                    <p className="text-gray-600 text-xs mt-0.5">{spec.label}</p>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div className="mt-6">
                <h3 className="text-white font-semibold mb-3">Features</h3>
                <div className="flex flex-wrap gap-2">
                  {['Air Conditioning', 'GPS Navigation', 'Bluetooth', 'Backup Camera', 'Cruise Control', 'USB Charging'].map((f) => (
                    <span key={f} className="flex items-center gap-1.5 bg-[#141B2D] text-gray-400 text-xs px-3 py-1.5 rounded-full">
                      <svg className="w-3.5 h-3.5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Booking Panel */}
          <div className="space-y-4">
            {booked ? (
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-white font-semibold text-lg mb-1">Booking Confirmed!</h3>
                <p className="text-gray-400 text-sm mb-4">Your reservation has been submitted successfully.</p>
                <Button variant="ghost" onClick={() => navigate('/dashboard')} className="w-full">View My Bookings</Button>
              </div>
            ) : (
              <div className="bg-[#1A2235] border border-[#232D42] rounded-2xl p-5">
                <h3 className="text-white font-semibold text-lg mb-5">Book This Car</h3>
                <form onSubmit={handleBooking} className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-xs font-medium mb-1.5 block">Pick-up Location</label>
                    <input
                      type="text"
                      placeholder="Enter pick-up location"
                      value={bookingForm.pickupLocation}
                      onChange={(e) => setBookingForm((p) => ({ ...p, pickupLocation: e.target.value }))}
                      className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs font-medium mb-1.5 block">Pick-up Date</label>
                    <input
                      type="date"
                      value={bookingForm.pickupDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setBookingForm((p) => ({ ...p, pickupDate: e.target.value }))}
                      className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs font-medium mb-1.5 block">Return Date</label>
                    <input
                      type="date"
                      value={bookingForm.returnDate}
                      min={bookingForm.pickupDate || new Date().toISOString().split('T')[0]}
                      onChange={(e) => setBookingForm((p) => ({ ...p, returnDate: e.target.value }))}
                      className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors [color-scheme:dark]"
                    />
                  </div>

                  {days > 0 && (
                    <div className="bg-[#141B2D] rounded-xl p-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">${car.pricePerDay}/day x {days} days</span>
                        <span className="text-gray-300">{formatCurrency(total)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Service fee</span>
                        <span className="text-gray-300">{formatCurrency(15)}</span>
                      </div>
                      <div className="border-t border-[#232D42] pt-2 flex justify-between">
                        <span className="text-white font-semibold">Total</span>
                        <span className="text-amber-400 font-bold">{formatCurrency(total + 15)}</span>
                      </div>
                    </div>
                  )}

                  <Button type="submit" className="w-full" size="lg" disabled={!car.available}>
                    {car.available ? (isAuthenticated ? 'Book Now' : 'Login to Book') : 'Not Available'}
                  </Button>
                </form>
              </div>
            )}

            {/* Info Cards */}
            {[
              { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'Free Cancellation', desc: 'Cancel up to 48h before pickup' },
              { icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z', title: 'Secure Payment', desc: 'Your payment info is encrypted' },
            ].map((item) => (
              <div key={item.title} className="bg-[#1A2235] border border-[#232D42] rounded-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{item.title}</p>
                  <p className="text-gray-500 text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Cars */}
        {relatedCars.length > 0 && (
          <div className="mt-12">
            <h3 className="text-white font-bold text-xl mb-6">Similar Cars</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedCars.map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Confirm Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Confirm Booking">
        <div className="space-y-4">
          <div className="bg-[#141B2D] rounded-xl p-4">
            <div className="flex items-center gap-3 mb-4">
              <img src={car.image} alt={car.name} className="w-16 h-12 object-cover rounded-lg" />
              <div>
                <p className="text-white font-semibold">{car.name}</p>
                <p className="text-gray-500 text-xs">{car.type}</p>
              </div>
            </div>
            {[
              ['Pick-up', bookingForm.pickupDate],
              ['Return', bookingForm.returnDate],
              ['Duration', `${days} day(s)`],
              ['Total', formatCurrency(total + 15)],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm py-1.5 border-b border-[#232D42] last:border-0">
                <span className="text-gray-500">{k}</span>
                <span className="text-white">{v}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setModalOpen(false)} className="flex-1">Cancel</Button>
            <Button onClick={confirmBooking} className="flex-1">Confirm Booking</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
