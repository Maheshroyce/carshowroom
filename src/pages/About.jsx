import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{ padding: '6rem 2rem 2rem', textAlign: 'center' }}
    >
      <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem' }}>
        <motion.h1
          className="gold"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{ fontSize: '2.5rem', marginBottom: '2rem' }}
        >
          About Elite Car Showroom
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}
        >
          Elite Car Showroom is the premier destination for discerning automotive enthusiasts seeking the pinnacle of luxury and performance. Our curated collection features the worlds most exclusive and prestigious automobiles, from timeless Rolls-Royce classics to heart-pounding Ferrari supercars.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{ fontSize: '1.1rem', lineHeight: '1.6' }}
        >
          With over two decades of experience in the luxury automotive market, we take pride in providing unparalleled service, expert guidance, and access to vehicles that define automotive excellence.
        </motion.p>
      </div>
    </motion.div>
  );
};

export default About;