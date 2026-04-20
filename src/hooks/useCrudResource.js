import { useCallback, useEffect, useState } from 'react';
import { getApiError } from '../services/api';

export default function useCrudResource(service, fallbackMessage) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await service.list();
      setItems(response.data || []);
    } catch (err) {
      setError(getApiError(err, fallbackMessage));
    } finally {
      setLoading(false);
    }
  }, [fallbackMessage, service]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  return {
    items,
    loading,
    error,
    reload: loadItems,
    setItems
  };
}
