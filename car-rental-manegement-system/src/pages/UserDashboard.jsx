import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MOCK_BOOKINGS, MOCK_CARS } from '../utils/constants';
import { getStatusColor, formatDate } from '../utils/helpers';
import Button from '../components/Button';

const NAV_ITEMS = [
  { id: 'overview', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: 'bookings', label: 'My Bookings', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { id: 'profile', label: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
];

export default function UserDashboard() {
  const { user, logout, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
  const [saved, setSaved] = useState(false);

  const stats = [
    { label: 'Total Bookings', value: '3', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', color: 'text-blue-400 bg-blue-400/10' },
    { label: 'Active Rentals', value: '1', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-green-400 bg-green-400/10' },
    { label: 'Total Spent', value: '$510', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-amber-400 bg-amber-400/10' },
    { label: 'Wishlist', value: '5', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', color: 'text-red-400 bg-red-400/10' },
  ];

  const saveProfile = (e) => {
    e.preventDefault();
    updateUser(profileForm);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen pt-16 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 bg-[#0A0F1A] border-r border-[#232D42] pt-6 shrink-0">
        <div className="px-4 mb-8">
          <div className="flex items-center gap-3 p-3 bg-[#1A2235] rounded-xl border border-[#232D42]">
            <div className="w-10 h-10 bg-amber-500/20 border border-amber-500/30 rounded-full flex items-center justify-center text-amber-400 font-bold">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-white text-sm font-semibold truncate">{user?.name || 'User'}</p>
              <p className="text-gray-500 text-xs truncate">{user?.email || ''}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-[#232D42]">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          {/* Mobile nav */}
          <div className="lg:hidden flex gap-2 mb-6 overflow-x-auto pb-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${
                  activeTab === item.id ? 'bg-amber-500 text-gray-900 font-semibold' : 'bg-[#1A2235] text-gray-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                <p className="text-gray-500 text-sm mt-1">Welcome back, {user?.name || 'User'}!</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="bg-[#1A2235] border border-[#232D42] rounded-xl p-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${s.color}`}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                      </svg>
                    </div>
                    <p className="text-2xl font-bold text-white">{s.value}</p>
                    <p className="text-gray-500 text-xs mt-1">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Recent Bookings */}
              <div className="bg-[#1A2235] border border-[#232D42] rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-[#232D42]">
                  <h3 className="text-white font-semibold">Recent Bookings</h3>
                  <button onClick={() => setActiveTab('bookings')} className="text-amber-400 text-xs hover:text-amber-300 transition-colors">
                    View all
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#232D42]">
                        {['ID', 'Car', 'Pick-up Date', 'Total', 'Status'].map((h) => (
                          <th key={h} className="text-left text-xs text-gray-500 font-medium px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_BOOKINGS.slice(0, 3).map((b) => (
                        <tr key={b.id} className="border-b border-[#232D42]/50 hover:bg-white/2 transition-colors">
                          <td className="px-5 py-3 text-gray-400 font-mono">{b.id}</td>
                          <td className="px-5 py-3 text-white">{b.car}</td>
                          <td className="px-5 py-3 text-gray-400">{b.pickupDate}</td>
                          <td className="px-5 py-3 text-white font-medium">{b.total}</td>
                          <td className="px-5 py-3">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getStatusColor(b.status)}`}>
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Browse Cars CTA */}
              <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/5 border border-amber-500/20 rounded-xl p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-white font-semibold">Ready for your next trip?</p>
                  <p className="text-gray-400 text-sm mt-0.5">Browse our fleet of premium vehicles.</p>
                </div>
                <Link to="/cars">
                  <Button>Browse Cars</Button>
                </Link>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div>
              <h1 className="text-2xl font-bold text-white mb-6">My Bookings</h1>
              <div className="bg-[#1A2235] border border-[#232D42] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#232D42]">
                        {['Booking ID', 'Car', 'Pick-up Date', 'Total', 'Status', 'Action'].map((h) => (
                          <th key={h} className="text-left text-xs text-gray-500 font-medium px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_BOOKINGS.map((b) => (
                        <tr key={b.id} className="border-b border-[#232D42]/50 hover:bg-white/2 transition-colors">
                          <td className="px-5 py-4 text-gray-400 font-mono">{b.id}</td>
                          <td className="px-5 py-4 text-white">{b.car}</td>
                          <td className="px-5 py-4 text-gray-400">{b.pickupDate}</td>
                          <td className="px-5 py-4 text-white font-medium">{b.total}</td>
                          <td className="px-5 py-4">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getStatusColor(b.status)}`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            {b.status === 'PENDING' && (
                              <Button variant="danger" size="sm">Cancel</Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div>
              <h1 className="text-2xl font-bold text-white mb-6">Profile Settings</h1>
              <div className="bg-[#1A2235] border border-[#232D42] rounded-xl p-6 max-w-xl">
                {saved && (
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg px-4 py-3 mb-5 text-green-400 text-sm">
                    Profile updated successfully!
                  </div>
                )}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-amber-500/20 border-2 border-amber-500/30 rounded-full flex items-center justify-center text-amber-400 font-bold text-2xl">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{user?.name || 'User'}</p>
                    <p className="text-gray-500 text-sm">Member since {new Date().getFullYear()}</p>
                  </div>
                </div>
                <form onSubmit={saveProfile} className="space-y-4">
                  {[
                    { label: 'Full Name', name: 'name', placeholder: 'Your full name', type: 'text' },
                    { label: 'Email', name: 'email', placeholder: 'your@email.com', type: 'email' },
                    { label: 'Phone', name: 'phone', placeholder: '+1 555 0000', type: 'tel' },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="text-gray-400 text-xs font-medium mb-1.5 block">{field.label}</label>
                      <input
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        value={profileForm[field.name]}
                        onChange={(e) => setProfileForm((p) => ({ ...p, [field.name]: e.target.value }))}
                        className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  ))}
                  <Button type="submit" className="w-full">Save Changes</Button>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
