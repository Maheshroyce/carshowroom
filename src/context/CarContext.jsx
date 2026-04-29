import { createContext, useContext, useReducer, useEffect } from 'react';
import { carReducer, initialState } from '../reducer/carReducer.js';

const CarContext = createContext();

export const useCar = () => {
  const context = useContext(CarContext);
  if (!context) {
    throw new Error('useCar must be used within a CarProvider');
  }
  return context;
};

export const CarProvider = ({ children }) => {
  const [state, dispatch] = useReducer(carReducer, initialState);

  useEffect(() => {
    // Simulate loading cars from API
    const loadCars = () => {
      const cars = [
        {
          id: 1,
          name: 'Rolls-Royce Phantom 8',
          price: 89900000,
          displayPrice: 'Rs. 8.99 - 29.20 Crore',
          type: 'Luxury',
          image: 'https://gaadify.com/wp-content/uploads/2023/03/Rolls-Royce-Phantom-8-Gaadify.jpg',
          specs: {
            engine: "V12",
            horsepower: "571 hp",
            torque: "900 Nm",
            engineType: "Twin Turbo V Engine",
            cylinders: "12",
            topSpeed: "250 km/h",
            acceleration: "5.3 sec"
          }
        },
        {
          id: 2,
          name: 'Ferrari 488 Spider',
          price: 44000000,
          displayPrice: 'Rs. 4.4 - 6.0 Crore',
          type: 'Sports',
          image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop',
          specs: {
            engine: "V8",
            horsepower: "661 hp",
            torque: "760 Nm",
            engineType: "Twin Turbo V Engine",
            cylinders: "8",
            topSpeed: "330 km/h",
            acceleration: "3.0 sec"
          }
        },
        {
          id: 3,
          name: 'Lamborghini Huracan',
          price: 32000000,
          displayPrice: 'Rs. 3.2 - 4.99 Crore',
          type: 'Sports',
          image: 'https://tse1.mm.bing.net/th/id/OIP.jS8rtQnuK8gwthOagq3iBQHaEK?pid=Api&P=0&h=180',
          specs: {
            engine: "V10",
            horsepower: "640 hp",
            torque: "600 Nm",
            engineType: "Naturally Aspirated V Engine",
            cylinders: "10",
            topSpeed: "325 km/h",
            acceleration: "2.9 sec"
          }
        },
        {
          id: 4,
          name: 'Rolls-Royce Ghost',
          price: 89000000,
          displayPrice: 'Rs. 8.9 - 11.5 Crore',
          type: 'Luxury',
          image: 'https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/bb-ghost-sii/page-properties/TILE-BBGSII-INDETAIL-TWIN-16_9.jpg',
          specs: {
            engine: "V12",
            horsepower: "571 hp",
            torque: "850 Nm",
            engineType: "Twin Turbo V Engine",
            cylinders: "12",
            topSpeed: "250 km/h",
            acceleration: "4.8 sec"
          }
        },
        {
          id: 5,
          name: 'Ferrari 488 pista',
          price: 40000000,
          displayPrice: 'Rs. 4.0 - 4.5 Crore',
          type: 'Sports',
          image: 'https://images.hdqwalls.com/download/ferrari-488-pista-on-track-4k-p6-1920x1080.jpg',
          specs: {
            engine: "V8",
            horsepower: "710 hp",
            torque: "770 Nm",
            engineType: "Twin Turbo V Engine",
            cylinders: "8",
            topSpeed: "340 km/h",
            acceleration: "2.85 sec"
          }
        },
        {
          id: 6,
          name: 'Lamborghini Urus Performante',
          price: 41800000,
          displayPrice: 'Rs. 4.18 - 4.57 Crore',
          type: 'Luxury',
          image: 'https://cdni.autocarindia.com/ExtraImages/20230309123229_lambo_urus_3_.jpg',
          specs: {
            engine: "V8",
            horsepower: "666 hp",
            torque: "850 Nm",
            engineType: "Twin Turbo V Engine",
            cylinders: "8",
            topSpeed: "306 km/h",
            acceleration: "3.3 sec"
          }
        },
        {
          id: 7,
          name: 'Rolls-Royce Cullinan Black Badge',
          price: 95000000,
          displayPrice: 'Rs. 9.5 - 12.0 Crore',
          type: 'Luxury',
          image: 'https://www.millermotorcars.com/imagetag/7721/main/l/New-2025-Rolls-Royce-Black-Badge-Cullinan.jpg',
          specs: {
            engine: "V12",
            horsepower: "600 hp",
            torque: "900 Nm",
            engineType: "Twin Turbo V Engine",
            cylinders: "12",
            topSpeed: "250 km/h",
            acceleration: "4.9 sec"
          }
        },
        {
          id: 8,
          name: 'Porsche 911 gt3 rs',
          price: 31000000,
          displayPrice: 'Rs. 3.1 - 3.5 Crore',
          type: 'Sports',
          image: 'https://pictures.porsche.com/rtt/iris?COSY-EU-100-1711coMvsi60AAt5FwcmBEgA4qP8iBUDxPE3Cb9pNXkBuNYdMGF4tl3U0%25z8rMH1spbWvanYb%255y%25oq%25vSTmjMXD4qAZeoNBPUSfUx4RmHlCgI7Zl2dioCxkF%25vUqQuEuWXsOGoxeV6iTio8zhRc2%25s3qA7fQh7BOJUPY0gZTBsN5jcg2dioC1pJQDcFGbIpYnfurXmZ5y%25BORrMzBjMXyi8Q72EGeQlv4DP7Rnwm',
          specs: {
            engine: "Flat-6",
            horsepower: "525 hp",
            torque: "465 Nm",
            engineType: "Naturally Aspirated Boxer Engine",
            cylinders: "6",
            topSpeed: "296 km/h",
            acceleration: "3.2 sec"
          }
        },
        {
          id: 9,
          name: 'Maybach s680',
          price: 32000000,
          displayPrice: 'Rs. 3.20 - 3.6 Crore',
          type: 'Luxury',
          image: 'https://cdn.gianhangvn.com/image/maybach-s680-bv-anh1-o056s3a.jpg',
          specs: {
            engine: "V12",
            horsepower: "612 hp",
            torque: "900 Nm",
            engineType: "Twin Turbo V Engine",
            cylinders: "12",
            topSpeed: "250 km/h",
            acceleration: "4.5 sec"
          }
        },
        {
          id: 10,
          name: 'Volkswagen Polo GT',
          price: 1150000,
          displayPrice: 'Rs. 10 - 13 Lakhs',
          type: 'Sedan',
          image: 'https://wallpapercave.com/wp/wp7640263.jpg',
          specs: {
            engine: "Inline-4",
            horsepower: "110 hp",
            torque: "175 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "180 km/h",
            acceleration: "10.5 sec"
          }
        },
        {
          id: 11,
          name: 'Hyundai Verna',
          price: 1450000,
          displayPrice: 'Rs. 11 - 18 Lakhs',
          type: 'Sedan',
          image: 'https://tse4.mm.bing.net/th/id/OIP.nBxnVyZRWH1XnVLbMtROagHaEL?pid=Api&P=0&h=180',
          specs: {
            engine: "Inline-4",
            horsepower: "120 hp",
            torque: "172 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "190 km/h",
            acceleration: "10.2 sec"
          }
        },
        {
          id: 12,
          name: 'Mahindra Scorpio N',
          price: 1900000,
          displayPrice: 'Rs. 13 - 25 Lakhs',
          type: 'SUV',
          image: 'https://mg.co.za/wp-content/uploads/2023/02/ScorpioN-0170.jpg',
          specs: {
            engine: "Inline-4",
            horsepower: "130 hp",
            torque: "300 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "165 km/h",
            acceleration: "13.5 sec"
          }
        },
        {
          id: 13,
          name: 'Mahindra XUV700',
          price: 2000000,
          displayPrice: 'Rs. 14 - 26 Lakhs',
          type: 'SUV',
          image: 'https://tse1.mm.bing.net/th/id/OIP.1mVg9gTgFYSbq5RPbFYHFgHaGB?pid=Api&P=0&h=180',
          specs: {
            engine: "Inline-4",
            horsepower: "170 hp",
            torque: "350 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "195 km/h",
            acceleration: "8.3 sec"
          }
        },
        {
          id: 14,
          name: 'Toyota Innova Crysta',
          price: 2300000,
          displayPrice: 'Rs. 20 - 26 Lakhs',
          type: 'SUV',
          image: 'https://www.goodreturns.in/img/1200x60x675/2023/01/toyotacrysta-1674812833.jpg',
          specs: {
            engine: "Inline-4",
            horsepower: "148 hp",
            torque: "360 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "170 km/h",
            acceleration: "10.1 sec"
          }
        },
        {
          id: 15,
          name: 'Jeep Compass',
          price: 2600000,
          displayPrice: 'Rs. 20 - 32 Lakhs',
          type: 'SUV',
          image: 'https://static0.carbuzzimages.com/wordpress/wp-content/uploads/2025/05/2026-jeep-compass-4-1.jpg',
          specs: {
            engine: "Inline-4",
            horsepower: "173 hp",
            torque: "350 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "200 km/h",
            acceleration: "9.2 sec"
          }
        },
        {
          id: 16,
          name: 'Ford Endeavour',
          price: 4000000,
          displayPrice: 'Rs. 35 - 45 Lakhs',
          type: 'SUV',
          image: 'https://i.pinimg.com/originals/e7/4f/ea/e74feaba1c50fd85ac9a33f05adbea64.jpg',
          specs: {
            engine: "V6",
            horsepower: "170 hp",
            torque: "420 Nm",
            engineType: "Turbocharged V Engine",
            cylinders: "6",
            topSpeed: "180 km/h",
            acceleration: "10.5 sec"
          }
        },
        {
          id: 17,
          name: 'Toyota Fortuner Legender GR-S',
          price: 4750000,
          displayPrice: 'Rs. 45 - 50 Lakhs',
          type: 'SUV',
          image: 'https://i.ytimg.com/vi/aTIcB60_vfk/maxresdefault.jpg',
          specs: {
            engine: "Inline-4",
            horsepower: "201 hp",
            torque: "500 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "190 km/h",
            acceleration: "9.8 sec"
          }
        },
        {
          id: 18,
          name: 'Jeep Wrangler',
          price: 6450000,
          displayPrice: 'Rs. 62 - 67 Lakhs',
          type: 'SUV',
          image: 'https://cdn.motor1.com/images/mgl/JOBW24/s1/2025-jeep-wrangler-392-final-edition.jpg',
          specs: {
            engine: "V6",
            horsepower: "285 hp",
            torque: "352 Nm",
            engineType: "Naturally Aspirated V Engine",
            cylinders: "6",
            topSpeed: "180 km/h",
            acceleration: "8.6 sec"
          }
        },
        {
          id: 19,
          name: 'MG Cyberster',
          price: 7500000,
          displayPrice: 'Rs. 70 - 80 Lakhs',
          type: 'Sports',
          image: 'https://assets.rebelmouse.io/media-library/2024-mg-cyberster.jpg?id=33501777&width=1200&height=800&quality=90&coordinates=150%2C0%2C150%2C0',
          specs: {
            engine: "Electric",
            horsepower: "536 hp",
            torque: "725 Nm",
            engineType: "Electric Motor",
            cylinders: "N/A",
            topSpeed: "200 km/h",
            acceleration: "3.2 sec"
          }
        },
        {
          id: 20,
          name: 'Ford Mustang GT',
          price: 8250000,
          displayPrice: 'Rs. 75 - 90 Lakhs',
          type: 'Sports',
          image: 'https://cdn.motor1.com/images/mgl/Rq2AYA/s1/2025-ford-mustang-shelby-gt350.jpg'
        },
        {
          id: 21,
          name: 'BMW M5 CS',
          price: 190000000,
          displayPrice: 'Rs. 1.8 - 2.0 Crore',
          type: 'Luxury',
          image: 'https://i.pinimg.com/originals/78/d8/44/78d844d2a766bf1089b30fe1b8ea38ed.jpg'
        },
        {
          id: 22,
          name: 'Audi RS7',
          price: 235000000,
          displayPrice: 'Rs. 2.2 - 2.5 Crore',
          type: 'Luxury',
          image: 'https://c.ndtvimg.com/2020-06/6f0vei1_audi-rs7_625x300_23_June_20.jpg'
        },
        {
          id: 23,
          name: 'Land Rover Defender 110 OCTA',
          price: 280000000,
          displayPrice: 'Rs. 2.6 - 3.0 Crore',
          type: 'Luxury',
          image: 'https://cdn.hiconsumption.com/wp-content/uploads/2024/07/2025-Land-Rover-Defender-OCTA-1-1440x960.jpg'
        },
        {
          id: 24,
          name: 'Maserati Quattroporte',
          price: 215000000,
          displayPrice: 'Rs. 1.8 - 2.5 Crore',
          type: 'Luxury',
          image: 'https://img.pcauto.com/model/images/modelPic/th/upload20250915/th/maserati/maserati_quattroporte/2019/IMG-2.jpg'
        },
        {
          id: 25,
          name: 'Mercedes-AMG G63',
          price: 365000000,
          displayPrice: 'Rs. 3.3 - 4.0 Crore',
          type: 'Luxury',
          image: 'https://www.pcarmarket.com/static/media/uploads/galleries/photos/uploads/galleries/24209-mohammed-2021-mercedes-benz-g-wagon/.thumbnails/04387005-9306-4F5C-8BFE-A9C2718CD893.jpg/04387005-9306-4F5C-8BFE-A9C2718CD893-tiny-2048x0-0.5x0.jpg'
        },
        {
          id: 26,
          name: 'Lexus LX',
          price: 26400000,
          displayPrice: 'Rs. 2.64 Crore',
          type: 'Luxury',
          image: 'https://i.ytimg.com/vi/K7OV_OfVEtI/maxresdefault.jpg'
        },
        {
          id: 27,
          name: 'Land Rover Range Rover SV',
          price: 42000000,
          displayPrice: 'Rs. 3.8 - 4.2 Crore',
          type: 'Luxury',
          image: 'https://www.largus.fr/images/2023-12/range-rover-2022-002.jpg'
        },
        {
          id: 28,
          name: 'GMC Hummer EV',
          price: 45000000,
          displayPrice: 'Rs. 3.5 - 4.5 Crore',
          type: 'Luxury',
          image: 'https://media.ed.edmunds-media.com/gmc/hummer-ev-suv/2025/oem/2025_gmc_hummer-ev-suv_4dr-suv_3x_fq_oem_1_1600.jpg'
        },
        {
          id: 29,
          name: 'BMW X7 competition',
          price: 13200000,
          displayPrice: 'Rs. 1.26 - 1.32 Crore',
          type: 'Luxury',
          image: 'https://tse1.mm.bing.net/th/id/OIP.RRzBWnNYmROusTOoeTnw5AHaE8?pid=Api&P=0&h=180'
        },
        {
          id: 30,
          name: 'Audi Q8',
          price: 13000000,
          displayPrice: 'Rs. 1.1 - 1.3 Crore',
          type: 'Luxury',
          image: 'https://cdni.autocarindia.com/ExtraImages/20230905025640_Audi%20Q8%20facelift.jpg'
        },
        {
          id: 31,
          name: 'Toyota Vellfire',
          price: 13000000,
          displayPrice: 'Rs. 1.20 - 1.30 Crore',
          type: 'Luxury',
          image: 'https://imgd-ct.aeplcdn.com/1280x720/n/cw/ec/154489/vellfire-right-front-three-quarter.jpeg?isig=0&q=80'
        },
        {
          id: 32,
          name: 'Kia Carnival',
          price: 6500000,
          displayPrice: 'Rs. 60 - 65 Lakhs',
          type: 'Premium',
          image: 'https://www.motortrend.com/files/682bc29be34d44000835bfa6/002-2026-kia-carnival-hybrid-prestige-front-view.jpg'
        },
        {
          id: 33,
          name: 'Skoda Sportline',
          price: 4000000,
          displayPrice: 'Rs. 35 - 40 Lakhs',
          type: 'Premium',
          image: 'https://i.bstr.es/highmotor/2024/09/skoda-superb-sportline-2024-1.jpg',
          specs: {
            engine: "Inline-4",
            horsepower: "190 hp",
            torque: "320 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "250 km/h",
            acceleration: "7.2 sec"
          }
        },
        {
          id: 34,
          name: 'Skoda Octavia RS',
          price: 5000000,
          displayPrice: 'Rs. 50 Lakhs+',
          type: 'Premium',
          image: 'https://acnews.blob.core.windows.net/imgnews/large/NAZ_bb99d18fbc0b4b2ab2e702a973379dff.webp',
          specs: {
            engine: "Inline-4",
            horsepower: "245 hp",
            torque: "370 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "250 km/h",
            acceleration: "6.7 sec"
          }
        },
        {
          id: 35,
          name: 'Volkswagen Virtus GT',
          price: 2000000,
          displayPrice: 'Rs. 15 - 20 Lakhs',
          type: 'Mid Range',
          image: 'https://www.financialexpress.com/wp-content/uploads/2024/10/Volkswagen-Virtus-GT-Sport-Plus.jpg?resize=300',
          specs: {
            engine: "Inline-4",
            horsepower: "148 hp",
            torque: "250 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "200 km/h",
            acceleration: "8.9 sec"
          }
        },
        {
          id: 36,
          name: 'Skoda Kushaq',
          price: 1900000,
          displayPrice: 'Rs. 10.7 - 19 Lakhs',
          type: 'Mid Range',
          image: 'https://motoringworld.in/wp-content/uploads/2021/06/Skoda-Kushaq-Review-15-Copy.jpg',
          specs: {
            engine: "Inline-4",
            horsepower: "150 hp",
            torque: "250 Nm",
            engineType: "Turbocharged Inline Engine",
            cylinders: "4",
            topSpeed: "190 km/h",
            acceleration: "9.1 sec"
          }
        }
      ];
      dispatch({ type: 'SET_CARS', payload: cars });
    };

    loadCars();
  }, []);

  return (
    <CarContext.Provider value={{ state, dispatch }}>
      {children}
    </CarContext.Provider>
  );
};