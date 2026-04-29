import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: 'Luxury Vehicle Sales',
      description: 'Exclusive access to the finest luxury and sports cars from renowned manufacturers worldwide.'
    },
    {
      title: 'Personalized Consultation',
      description: 'Expert guidance to help you find the perfect vehicle that matches your lifestyle and preferences.'
    },
    {
      title: 'Vehicle Customization',
      description: 'Tailored modifications and personalization services to make your car uniquely yours.'
    },
    {
      title: 'Maintenance & Care',
      description: 'Comprehensive maintenance packages and care services for your luxury investment.'
    },
    {
      title: 'Trade-In Services',
      description: 'Competitive trade-in values and seamless transition to your next dream car.'
    },
    {
      title: 'VIP Concierge',
      description: 'White-glove service including delivery, registration, and ongoing support.'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={{ padding: '6rem 2rem 2rem' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <motion.h1
          className="gold"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          style={{ fontSize: '2.5rem', marginBottom: '1rem' }}
        >
          Our Services
        </motion.h1>
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.8)' }}
        >
          Experience unparalleled luxury automotive services
        </motion.p>
      </div>

      <motion.div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          margin: '0 2rem'
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.5 }}
            style={{ textAlign: 'center', padding: '2rem' }}
          >
            <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>{service.title}</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: '1.5' }}>{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Services;