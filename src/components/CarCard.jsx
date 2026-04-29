import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCar } from '../context/CarContext.jsx';

const CarCard = ({ car }) => {
  const { state, dispatch } = useCar();
  const navigate = useNavigate();
  const isInWishlist = state.wishlist.includes(car.id);

  const toggleWishlist = () => {
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: car.id });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: car.id });
    }
  };

  const handleViewDetails = () => {
    navigate(`/car/${car.id}`);
  };

  return (
    <motion.div
      className="card"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        width: '100%',
        maxWidth: '350px',
        textAlign: 'center',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <button
        onClick={toggleWishlist}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'rgba(0, 0, 0, 0.6)',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem',
          zIndex: 10,
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => (e.target.style.background = 'rgba(255, 215, 0, 0.9)')}
        onMouseLeave={(e) => (e.target.style.background = 'rgba(0, 0, 0, 0.6)')}
      >
        {isInWishlist ? '❤️' : '🤍'}
      </button>
      <img
        src={car.image}
        alt={car.name}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '10px',
          marginBottom: '1rem'
        }}
      />
      <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>{car.name}</h3>
      <p style={{ color: '#ffd700', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        {car.displayPrice ?? `INR ${car.price.toLocaleString()}`}
      </p>
      <span
        style={{
          background: car.type === 'Luxury' ? '#ffd700' : '#ff6b6b',
          color: '#000',
          padding: '0.2rem 0.5rem',
          borderRadius: '10px',
          fontSize: '0.8rem',
          fontWeight: 'bold'
        }}
      >
        {car.type}
      </span>
      <button
        onClick={handleViewDetails}
        style={{
          background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
          color: 'white',
          border: 'none',
          padding: '0.5rem 1rem',
          borderRadius: '8px',
          fontSize: '0.9rem',
          fontWeight: '600',
          cursor: 'pointer',
          marginTop: '1rem',
          transition: 'all 0.3s ease',
          width: '100%'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = 'none';
        }}
      >
        View Details
      </button>
    </motion.div>
  );
};

export default CarCard;