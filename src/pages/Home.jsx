import { motion } from 'framer-motion';
import CarCard from '../components/CarCard.jsx';
import Filter from '../components/Filter.jsx';
import { useCar } from '../context/CarContext';

const Home = () => {
  const { state } = useCar();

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
          Welcome to Elite Car Showroom
        </motion.h1>
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)' }}
        >
          Discover the finest collection of luxury and sports cars
        </motion.p>
      </div>

      <Filter />



      {state.filteredCars.length === 0 ? (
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
          <h3>No cars found</h3>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>
            Try adjusting your search or filter criteria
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
          {state.filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default Home;