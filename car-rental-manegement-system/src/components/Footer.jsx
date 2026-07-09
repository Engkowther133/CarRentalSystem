import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0A0F1A] border-t border-[#232D42] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                  <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1h3.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1v-6a1 1 0 00-.293-.707l-3-3A1 1 0 0016 4H3z"/>
                </svg>
              </div>
              <span className="text-white font-bold text-lg">Drive<span className="text-amber-500">X</span></span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              At DriveX, we are passionate about providing premium car rental services with quality, reliability, and customer satisfaction.
            </p>
            <div className="flex gap-3">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((s) => (
                <a key={s} href="#" className="w-8 h-8 bg-[#1A2235] border border-[#232D42] rounded-lg flex items-center justify-center text-gray-500 hover:text-amber-400 hover:border-amber-500/30 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[['/', 'Home'], ['/cars', 'Our Cars'], ['/login', 'Login'], ['/register', 'Register']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-gray-500 hover:text-amber-400 text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stats */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Why DriveX</h4>
            <ul className="space-y-2.5">
              {['Wide Range of Cars', 'Best Price Guarantee', '24/7 Customer Support', 'Easy & Fast Booking'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4 text-amber-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact Us</h4>
            <ul className="space-y-3">
              {[
                { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', text: '+1 (555) 123-4567' },
                { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', text: 'info@drivex.com' },
                { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z', text: '123 Street, New York, USA' },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-500">
                  <svg className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                  {item.text}
                </li>
              ))}
              <li className="flex items-start gap-2.5 text-sm text-gray-500">
                <svg className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Mon - Sun: 9AM - 10PM
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#232D42] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-6">
            {[
              { value: '150+', label: 'Premium Cars' },
              { value: '5000+', label: 'Happy Customers' },
              { value: '20+', label: 'Locations' },
              { value: '10+', label: 'Years Experience' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-amber-400 font-bold text-lg">{s.value}</p>
                <p className="text-gray-600 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 text-sm">&copy; {new Date().getFullYear()} DriveX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
