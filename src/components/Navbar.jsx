import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.nav
      className="glass"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        margin: '1rem',
        borderRadius: '15px'
      }}
    >
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1 className="gold" style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
          ELITE CAR SHOWROOM
        </h1>
      </Link>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#ffffff', fontWeight: '500' }}>
          Home
        </Link>
        <Link to="/about" style={{ textDecoration: 'none', color: '#ffffff', fontWeight: '500' }}>
          About
        </Link>
        <Link to="/services" style={{ textDecoration: 'none', color: '#ffffff', fontWeight: '500' }}>
          Services
        </Link>
        <Link to="/contact" style={{ textDecoration: 'none', color: '#ffffff', fontWeight: '500' }}>
          Contact
        </Link>
        <Link to="/saved" style={{ textDecoration: 'none', color: '#ffffff', fontWeight: '500' }}>
          Saved Cars
        </Link>

        {user ? (
          <>
            <Link to="/profile" style={{ textDecoration: 'none', color: '#ffffff', fontWeight: '500' }}>
              Profile
            </Link>
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">
            <button className="btn btn-primary">Login</button>
          </Link>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;