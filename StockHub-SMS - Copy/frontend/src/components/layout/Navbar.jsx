import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Package, Warehouse, ArrowLeftRight, LayoutDashboard, FileText, LogOut, Menu, X, Box } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isDashboard = location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/products') ||
    location.pathname.startsWith('/warehouses') ||
    location.pathname.startsWith('/transactions') ||
    location.pathname.startsWith('/reports');

  const navLinks = user ? [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/products', label: 'Products', icon: Package },
    { to: '/warehouses', label: 'Warehouses', icon: Warehouse },
    { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
    { to: '/reports', label: 'Reports', icon: FileText },
  ] : [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`sticky top-0 z-50 ${isDashboard ? 'bg-white shadow-sm' : 'bg-transparent absolute w-full'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2">
            <Box className="w-7 h-7 text-rust" />
            <span className="text-xl font-bold text-ink">StockHub</span>
          </Link>

          {user && (
            <>
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = location.pathname === link.to;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                        ${isActive
                          ? 'bg-rust/10 text-rust'
                          : 'text-graphite/70 hover:text-rust hover:bg-rust/5'
                        }`}
                    >
                      <Icon className="w-4 h-4" />
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <div className="hidden md:flex items-center gap-4">
                <span className="text-sm text-graphite/60">{user.fullName}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-sm text-graphite/60 hover:text-rust transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-lg text-graphite hover:bg-rust/5"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </>
          )}
        </div>

        {menuOpen && user && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
                    ${isActive ? 'bg-rust/10 text-rust' : 'text-graphite/70'}`}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
            <div className="border-t border-gray-100 mt-2 pt-2">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 text-sm text-red-600 w-full"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
