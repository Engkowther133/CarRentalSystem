import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CarCard from '../components/CarCard';
import { MOCK_CARS } from '../utils/constants';

function SearchBar() {
  const navigate = useNavigate();
  const [search, setSearch] = useState({ location: '', pickupDate: '', returnDate: '', type: '' });

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/cars');
  };

  return (
    <form onSubmit={handleSearch} className="bg-[#1A2235]/90 backdrop-blur-md border border-[#232D42] rounded-2xl p-4 shadow-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z', label: 'Pick-up Location', type: 'text', placeholder: 'Select location', key: 'location' },
          { icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', label: 'Pick-up Date', type: 'date', placeholder: '', key: 'pickupDate' },
          { icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', label: 'Return Date', type: 'date', placeholder: '', key: 'returnDate' },
        ].map((field) => (
          <div key={field.key} className="flex flex-col gap-1">
            <label className="text-gray-500 text-xs flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={field.icon} />
              </svg>
              {field.label}
            </label>
            <input
              type={field.type}
              placeholder={field.placeholder}
              value={search[field.key]}
              onChange={(e) => setSearch((p) => ({ ...p, [field.key]: e.target.value }))}
              className="bg-transparent border-0 text-white text-sm placeholder-gray-600 focus:outline-none [color-scheme:dark]"
            />
          </div>
        ))}
        <div className="flex flex-col gap-1">
          <label className="text-gray-500 text-xs flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-3-3A1 1 0 0016 4H3z" />
            </svg>
            Car Type
          </label>
          <select
            value={search.type}
            onChange={(e) => setSearch((p) => ({ ...p, type: e.target.value }))}
            className="bg-transparent border-0 text-white text-sm focus:outline-none"
          >
            <option value="" className="bg-[#1A2235]">All Types</option>
            {['Sedan', 'SUV', 'Hatchback', 'Luxury'].map((t) => (
              <option key={t} value={t} className="bg-[#1A2235]">{t}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold text-sm px-6 py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Search Car
        </button>
      </div>
    </form>
  );
}

const FEATURES = [
  { icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Best Prices', desc: 'Affordable rates for all budgets' },
  { icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', title: 'Easy Booking', desc: 'Reserve in minutes' },
  { icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z', title: '24/7 Support', desc: "We're here to help" },
  { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'Quality Cars', desc: 'Well maintained fleet' },
];

export default function Home() {
  const featuredCars = MOCK_CARS.filter((c) => c.available).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Hero car"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1420] via-[#0F1420]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1420] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-3 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
              <span className="text-amber-400 text-xs font-medium">#1 Car Rental Service</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Find The Perfect Car<br />
              For Your <span className="text-amber-400">Journey</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
              Choose from a wide range of quality vehicles at the best prices. Book in minutes and drive away today.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/cars"
                className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/30 text-sm"
              >
                Browse Cars
              </Link>
              <a
                href="#about"
                className="border border-white/20 text-white hover:bg-white/10 font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm"
              >
                Our Services
              </a>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-14">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-[#141B2D] border-y border-[#232D42] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={f.icon} />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{f.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Cars */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-amber-400 text-sm font-medium mb-2">Top Picks</p>
            <h2 className="text-3xl font-bold text-white">Popular Cars</h2>
          </div>
          <Link
            to="/cars"
            className="text-amber-400 hover:text-amber-300 text-sm font-medium flex items-center gap-1 transition-colors"
          >
            View All Cars
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#0A0F1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-400 text-sm font-medium mb-2">About Us</p>
              <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
                We Are Passionate<br />About Premium Cars
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                At DriveX, we are passionate about providing premium car rental services with quality, reliability, and customer satisfaction. With over 10 years of experience, we have built a reputation for excellence.
              </p>
              <div className="space-y-3 mb-8">
                {['Wide Range of Cars', 'Best Price Guarantee', '24/7 Customer Support', 'Easy & Fast Booking'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-10">
                {[['150+', 'Premium Cars'], ['5000+', 'Happy Customers'], ['20+', 'Locations'], ['10+', 'Years Experience']].map(([val, lbl]) => (
                  <div key={lbl}>
                    <p className="text-2xl font-bold text-amber-400">{val}</p>
                    <p className="text-gray-600 text-xs mt-0.5">{lbl}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src="https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="About DriveX"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent" />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -left-6 bg-[#1A2235] border border-[#232D42] rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">4.9/5</p>
                    <p className="text-gray-500 text-xs">Customer Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-amber-400 text-sm font-medium mb-2">Get In Touch</p>
            <h2 className="text-4xl font-bold text-white mb-6">Contact Us</h2>
            <div className="space-y-4">
              {[
                { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', label: 'Phone', value: '+1 (555) 123-4567' },
                { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label: 'Email', value: 'info@drivex.com' },
                { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z', label: 'Location', value: '123 Street, New York, USA' },
                { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Working Hours', value: 'Mon – Sun: 9AM – 10PM' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4 p-4 bg-[#1A2235] border border-[#232D42] rounded-xl">
                  <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">{item.label}</p>
                    <p className="text-white text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#1A2235] border border-[#232D42] rounded-2xl p-6">
            <h3 className="text-white font-semibold text-lg mb-5">Send Us a Message</h3>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold py-3 rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
