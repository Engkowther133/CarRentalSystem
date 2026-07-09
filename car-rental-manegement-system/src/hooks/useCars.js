import { useState, useEffect, useCallback } from 'react';
import carService from '../services/carService';

export function useCars(params = {}) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  const fetchCars = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await carService.getAllCars(params);
      if (Array.isArray(data)) {
        setCars(data);
      } else {
        setCars(data.content || data.cars || []);
        setTotalPages(data.totalPages || 1);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load cars');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  return { cars, loading, error, totalPages, refetch: fetchCars };
}

export function useCarDetails(id) {
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    carService.getCarById(id)
      .then(({ data }) => setCar(data))
      .catch((err) => setError(err.response?.data?.message || 'Car not found'))
      .finally(() => setLoading(false));
  }, [id]);

  return { car, loading, error };
}
