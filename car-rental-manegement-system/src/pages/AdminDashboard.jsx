import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MOCK_BOOKINGS, MOCK_CARS } from '../utils/constants';
import { getStatusColor } from '../utils/helpers';
import Button from '../components/Button';
import Modal from '../components/Modal';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: 'cars', label: 'Cars', icon: 'M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-3-3A1 1 0 0016 4H3z' },
  { id: 'bookings', label: 'Bookings', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { id: 'customers', label: 'Customers', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
];

const CUSTOMERS = [
  { id: 1, name: 'John Doe', email: 'john@example.com', bookings: 3, status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', bookings: 1, status: 'Active' },
  { id: 3, name: 'Michael Johnson', email: 'michael@example.com', bookings: 5, status: 'Active' },
  { id: 4, name: 'Emily Davis', email: 'emily@example.com', bookings: 2, status: 'Inactive' },
];

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [addCarModal, setAddCarModal] = useState(false);
  const [carForm, setCarForm] = useState({ name: '', type: 'Sedan', pricePerDay: '', transmission: 'Automatic' });

  const stats = [
    { label: 'Total Cars', value: '120', icon: 'M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-3-3A1 1 0 0016 4H3z', color: 'text-blue-400 bg-blue-400/10' },
    { label: 'Total Bookings', value: '320', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', color: 'text-amber-400 bg-amber-400/10' },
    { label: 'Total Customers', value: '250', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', color: 'text-green-400 bg-green-400/10' },
    { label: 'Total Revenue', value: '$24,580', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'text-purple-400 bg-purple-400/10' },
  ];

  return (
    <div className="min-h-screen pt-16 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 bg-[#0A0F1A] border-r border-[#232D42] pt-6 shrink-0">
        <div className="px-4 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-3-3A1 1 0 0016 4H3z"/>
              </svg>
            </div>
            <span className="text-white font-bold">Drive<span className="text-amber-500">X</span></span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-[#1A2235] rounded-xl border border-[#232D42]">
            <div className="w-9 h-9 bg-amber-500/20 border border-amber-500/30 rounded-full flex items-center justify-center text-amber-400 font-bold text-sm">
              {user?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="overflow-hidden">
              <p className="text-white text-sm font-medium truncate">{user?.name || 'Admin'}</p>
              <p className="text-gray-500 text-xs">Administrator</p>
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
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors"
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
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

          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                  <p className="text-gray-500 text-sm mt-1">Welcome back, {user?.name || 'Admin'}!</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#1A2235] border border-[#232D42] rounded-lg flex items-center justify-center text-gray-400 cursor-pointer hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </div>
                  <div className="w-8 h-8 bg-amber-500/20 border border-amber-500/30 rounded-lg flex items-center justify-center text-amber-400 font-bold text-sm cursor-pointer">
                    {user?.name?.charAt(0).toUpperCase() || 'A'}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="bg-[#1A2235] border border-[#232D42] rounded-xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-gray-500 text-xs font-medium">{s.label}</p>
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${s.color}`}>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                        </svg>
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-white">{s.value}</p>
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
                        {['ID', 'Customer', 'Car', 'Pick-up Date', 'Total', 'Status'].map((h) => (
                          <th key={h} className="text-left text-xs text-gray-500 font-medium px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_BOOKINGS.map((b) => (
                        <tr key={b.id} className="border-b border-[#232D42]/50 hover:bg-white/2 transition-colors">
                          <td className="px-5 py-3 text-gray-400 font-mono">{b.id}</td>
                          <td className="px-5 py-3 text-white">{b.customer}</td>
                          <td className="px-5 py-3 text-gray-400">{b.car}</td>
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
            </div>
          )}

          {activeTab === 'cars' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white">Fleet Management</h1>
                <Button onClick={() => setAddCarModal(true)}>+ Add Car</Button>
              </div>
              <div className="bg-[#1A2235] border border-[#232D42] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#232D42]">
                        {['Car', 'Type', 'Price/Day', 'Transmission', 'Status', 'Actions'].map((h) => (
                          <th key={h} className="text-left text-xs text-gray-500 font-medium px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_CARS.map((c) => (
                        <tr key={c.id} className="border-b border-[#232D42]/50 hover:bg-white/2 transition-colors">
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-3">
                              <img src={c.image} alt={c.name} className="w-12 h-8 object-cover rounded-md" />
                              <span className="text-white font-medium">{c.name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-3 text-gray-400">{c.type}</td>
                          <td className="px-5 py-3 text-amber-400 font-semibold">${c.pricePerDay}</td>
                          <td className="px-5 py-3 text-gray-400">{c.transmission}</td>
                          <td className="px-5 py-3">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${c.available ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'}`}>
                              {c.available ? 'Available' : 'Unavailable'}
                            </span>
                          </td>
                          <td className="px-5 py-3">
                            <div className="flex gap-2">
                              <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Edit</button>
                              <button className="text-xs text-red-400 hover:text-red-300 transition-colors">Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div>
              <h1 className="text-2xl font-bold text-white mb-5">All Bookings</h1>
              <div className="bg-[#1A2235] border border-[#232D42] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#232D42]">
                        {['ID', 'Customer', 'Car', 'Pick-up Date', 'Total', 'Status', 'Actions'].map((h) => (
                          <th key={h} className="text-left text-xs text-gray-500 font-medium px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_BOOKINGS.map((b) => (
                        <tr key={b.id} className="border-b border-[#232D42]/50 hover:bg-white/2 transition-colors">
                          <td className="px-5 py-4 text-gray-400 font-mono">{b.id}</td>
                          <td className="px-5 py-4 text-white">{b.customer}</td>
                          <td className="px-5 py-4 text-gray-400">{b.car}</td>
                          <td className="px-5 py-4 text-gray-400">{b.pickupDate}</td>
                          <td className="px-5 py-4 text-white font-medium">{b.total}</td>
                          <td className="px-5 py-4">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getStatusColor(b.status)}`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex gap-2">
                              <button className="text-xs text-green-400 hover:text-green-300 transition-colors">Confirm</button>
                              <button className="text-xs text-red-400 hover:text-red-300 transition-colors">Cancel</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div>
              <h1 className="text-2xl font-bold text-white mb-5">Customer Management</h1>
              <div className="bg-[#1A2235] border border-[#232D42] rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#232D42]">
                        {['Customer', 'Email', 'Bookings', 'Status', 'Actions'].map((h) => (
                          <th key={h} className="text-left text-xs text-gray-500 font-medium px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {CUSTOMERS.map((c) => (
                        <tr key={c.id} className="border-b border-[#232D42]/50 hover:bg-white/2 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-400 font-semibold text-sm">
                                {c.name.charAt(0)}
                              </div>
                              <span className="text-white">{c.name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-gray-400">{c.email}</td>
                          <td className="px-5 py-4 text-gray-300">{c.bookings}</td>
                          <td className="px-5 py-4">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${c.status === 'Active' ? 'text-green-400 bg-green-400/10' : 'text-gray-400 bg-gray-400/10'}`}>
                              {c.status}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Add Car Modal */}
      <Modal isOpen={addCarModal} onClose={() => setAddCarModal(false)} title="Add New Car">
        <div className="space-y-4">
          {[
            { label: 'Car Name', name: 'name', placeholder: 'e.g. Toyota Camry', type: 'text' },
            { label: 'Price Per Day ($)', name: 'pricePerDay', placeholder: '45', type: 'number' },
          ].map((f) => (
            <div key={f.name}>
              <label className="text-gray-400 text-xs font-medium mb-1.5 block">{f.label}</label>
              <input
                type={f.type}
                placeholder={f.placeholder}
                value={carForm[f.name]}
                onChange={(e) => setCarForm((p) => ({ ...p, [f.name]: e.target.value }))}
                className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>
          ))}
          <div>
            <label className="text-gray-400 text-xs font-medium mb-1.5 block">Car Type</label>
            <select
              value={carForm.type}
              onChange={(e) => setCarForm((p) => ({ ...p, type: e.target.value }))}
              className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
            >
              {['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Truck', 'Van'].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-gray-400 text-xs font-medium mb-1.5 block">Transmission</label>
            <select
              value={carForm.transmission}
              onChange={(e) => setCarForm((p) => ({ ...p, transmission: e.target.value }))}
              className="w-full bg-[#141B2D] border border-[#232D42] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
            >
              {['Automatic', 'Manual'].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" onClick={() => setAddCarModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={() => setAddCarModal(false)} className="flex-1">Add Car</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
