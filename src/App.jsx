
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { CarProvider } from './context/CarContext.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import Profile from './pages/Profile.jsx';
import Login from './pages/Login.jsx';
import CarDetails from './pages/CarDetails.jsx';
import SavedCars from './pages/SavedCars.jsx';

function App() {
  return (
    <div className="app">
      <AuthProvider>
        <CarProvider>
          <Router>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/profile" element={<Profile />} />
<Route path="/login" element={<Login />} />
              <Route path="/saved" element={<SavedCars />} />
              <Route path="/car/:id" element={<CarDetails />} />
            </Routes>
          </Router>
        </CarProvider>
      </AuthProvider>
    </div>
  );
}

export default App;