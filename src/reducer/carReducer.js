export const initialState = {
  cars: [],
  filteredCars: [],
  searchTerm: '',
  filterType: 'All',
  priceFilter: '',
  priceUnit: 'Crores',
  wishlist: []
};

const applyFilters = (cars, searchTerm, filterType, priceFilter, priceUnit) => {
  const normalizedSearch = searchTerm.toLowerCase();
  let maxPrice = Number(priceFilter);

  // Convert input price to actual price in rupees
  if (priceFilter && maxPrice > 0) {
    if (priceUnit === 'Crores') {
      maxPrice = maxPrice * 10000000; // 1 Crore = 10 million
    } else if (priceUnit === 'Lakhs') {
      maxPrice = maxPrice * 100000; // 1 Lakh = 100 thousand
    }
  }

  return cars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(normalizedSearch);
    const matchesType = filterType === 'All' || car.type === filterType;
    const matchesPrice = !priceFilter || car.price <= maxPrice;

    return matchesSearch && matchesType && matchesPrice;
  });
};

export const carReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CARS':
      return {
        ...state,
        cars: action.payload,
        filteredCars: action.payload
      };
    case 'SET_SEARCH_TERM': {
      const searchTerm = action.payload;
      const filteredCars = applyFilters(
        state.cars,
        searchTerm,
        state.filterType,
        state.priceFilter,
        state.priceUnit
      );
      return {
        ...state,
        searchTerm,
        filteredCars
      };
    }
    case 'SET_FILTER_TYPE': {
      const filterType = action.payload;
      const filteredCars = applyFilters(
        state.cars,
        state.searchTerm,
        filterType,
        state.priceFilter,
        state.priceUnit
      );
      return {
        ...state,
        filterType,
        filteredCars
      };
    }
    case 'SET_PRICE_FILTER': {
      const priceFilter = action.payload;
      const filteredCars = applyFilters(
        state.cars,
        state.searchTerm,
        state.filterType,
        priceFilter,
        state.priceUnit
      );
      return {
        ...state,
        priceFilter,
        filteredCars
      };
    }
    case 'SET_PRICE_UNIT': {
      const priceUnit = action.payload;
      const filteredCars = applyFilters(
        state.cars,
        state.searchTerm,
        state.filterType,
        state.priceFilter,
        priceUnit
      );
      return {
        ...state,
        priceUnit,
        filteredCars
      };
    }
    case 'ADD_TO_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.includes(action.payload)
          ? state.wishlist
          : [...state.wishlist, action.payload]
      };
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(id => id !== action.payload)
      };
    default:
      return state;
  }
};