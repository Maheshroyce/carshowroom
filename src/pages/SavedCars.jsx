import { motion } from 'framer-motion';
import CarCard from '../components/CarCard.jsx';
import { useCar } from '../context/CarContext.jsx';

const SavedCars = () => {
  const { state } = useCar();

  const savedCars = state.cars.filter((car) => state.wishlist.includes(car.id));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ padding: '6rem 2rem 2rem' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <motion.h1
          className="gold"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          style={{ fontSize: '3rem', marginBottom: '1rem' }}
        >
          Your Saved Cars
        </motion.h1>
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)' }}
        >
          Discover cars you've added to your wishlist
        </motion.p>
      </div>

      {savedCars.length === 0 ? (
        <motion.div
          className="card"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            textAlign: 'center',
            padding: '3rem',
            margin: '2rem auto',
            maxWidth: '500px'
          }}
        >
          <h3>No saved cars yet</h3>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>
            Add cars to your wishlist from the home page to see them here
          </p>
        </motion.div>
      ) : (
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem',
            margin: '2rem'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {savedCars.map((car) => (
            <CarCard key={`saved-${car.id}`} car={car} />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default SavedCars;

