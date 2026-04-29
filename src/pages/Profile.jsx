import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ padding: '6rem 2rem 2rem', textAlign: 'center' }}
      >
        <div className="card" style={{ maxWidth: '500px', margin: '0 auto', padding: '3rem' }}>
          <h2>Please log in to view your profile</h2>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{ padding: '6rem 2rem 2rem' }}
    >
      <div className="card" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem', textAlign: 'center' }}>
        <motion.h1
          className="gold"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{ fontSize: '2.5rem', marginBottom: '2rem' }}
        >
          Welcome, {user.username}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
            Thank you for being a valued member of Elite Car Showroom.
          </p>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '10px' }}>
            <h3 style={{ marginBottom: '1rem' }}>Your Profile</h3>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Member Since:</strong> {new Date().toLocaleDateString()}</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Profile;