import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { logout } from '../store/slices/authSlice';
import { LogOut, Package, LayoutDashboard, Settings } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Package className="text-primary" size={24} />
        <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>ProductHub</span>
      </div>
      
      <div className="nav-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <LayoutDashboard size={18} />
            Dashboard
          </div>
        </Link>
        <Link to="/manage" className={location.pathname === '/manage' ? 'active' : ''}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Settings size={18} />
            Manage
          </div>
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user.firstName} {user.lastName}</p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.email}</p>
        </div>
        <button onClick={handleLogout} className="danger" style={{ padding: '0.4rem' }}>
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
