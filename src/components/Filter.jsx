import { useCallback, useMemo } from 'react';
import { useCar } from '../context/CarContext.jsx';

const Filter = () => {
  const { state, dispatch } = useCar();

  const carTypes = useMemo(() => {
    const types = new Set(state.cars.map(car => car.type));
    return Array.from(types).sort();
  }, [state.cars]);

  const handleSearchChange = useCallback((e) => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: e.target.value });
  }, [dispatch]);

  const handleFilterChange = useCallback((e) => {
    dispatch({ type: 'SET_FILTER_TYPE', payload: e.target.value });
  }, [dispatch]);

  const handlePriceChange = useCallback((e) => {
    dispatch({ type: 'SET_PRICE_FILTER', payload: e.target.value });
  }, [dispatch]);

  const handlePriceUnitChange = useCallback((e) => {
    dispatch({ type: 'SET_PRICE_UNIT', payload: e.target.value });
  }, [dispatch]);

  return (
    <div
      className="glass"
      style={{
        padding: '2rem',
        margin: '2rem',
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}
    >
      <input
        type="text"
        placeholder="Search cars..."
        value={state.searchTerm}
        onChange={handleSearchChange}
        className="input"
        style={{ flex: 1, minWidth: '200px' }}
      />
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <input
          type="number"
          min="0"
          step="1"
          placeholder="Max price"
          value={state.priceFilter}
          onChange={handlePriceChange}
          className="input"
          style={{ width: '140px' }}
        />
        <select
          value={state.priceUnit}
          onChange={handlePriceUnitChange}
          className="input"
          style={{ width: '120px', padding: '0.6rem' }}
        >
          <option value="Crores" style={{ color: '#000', backgroundColor: '#fff' }}>Crores</option>
          <option value="Lakhs" style={{ color: '#000', backgroundColor: '#fff' }}>Lakhs</option>
        </select>
      </div>
      <select
        value={state.filterType}
        onChange={handleFilterChange}
        className="input"
        style={{ width: '150px' }}
      >
        <option value="All" style={{ color: '#000', backgroundColor: '#fff' }}>All Types</option>
        {carTypes.map((type) => (
          <option key={type} value={type} style={{ color: '#000', backgroundColor: '#fff' }}>
            {type}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;