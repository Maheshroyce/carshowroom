import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCar } from '../context/CarContext';
import './CarDetails.css';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useCar();

  const car = state.cars.find(car => car.id === parseInt(id));

  if (!car) {
    return (
      <div className="car-details-container">
        <div className="car-details-content">
          <h2>Car not found</h2>
          <button onClick={() => navigate('/')} className="back-button">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="car-details-container">
      <div className="car-details-content">
        <button onClick={() => navigate('/')} className="back-button">
          ← Back to Home
        </button>

        <div className="car-details-header">
          <h1>{car.name}</h1>
          <p className="car-price">{car.displayPrice}</p>
        </div>

        <div className="car-details-main">
          <div className="car-image-section">
            <img src={car.image} alt={car.name} className="car-detail-image" />
          </div>

          <div className="car-specs-section">
            <h2>Specifications</h2>
            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">Engine:</span>
                <span className="spec-value">{car.specs.engine}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Horsepower:</span>
                <span className="spec-value">{car.specs.horsepower}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Torque:</span>
                <span className="spec-value">{car.specs.torque}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Engine Type:</span>
                <span className="spec-value">{car.specs.engineType}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Cylinders:</span>
                <span className="spec-value">{car.specs.cylinders}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Top Speed:</span>
                <span className="spec-value">{car.specs.topSpeed}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Acceleration (0-100 km/h):</span>
                <span className="spec-value">{car.specs.acceleration}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;