import { useEffect, useState } from 'react';
import productsService from '../services/productsService';
import providersService from '../services/providersService';
import salesService from '../services/salesService';
import usersService from '../services/usersService';

export default function useDashboardSummary() {
  const [summary, setSummary] = useState({
    products: 0,
    providers: 0,
    users: 0,
    sales: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSummary() {
      try {
        const [products, providers, users, sales] = await Promise.all([
          productsService.list(),
          providersService.list(),
          usersService.list(),
          salesService.list()
        ]);

        const salesData = sales.data || [];
        const revenue = salesData.reduce(
          (accumulator, sale) => accumulator + Number(sale.total || 0),
          0
        );

        setSummary({
          products: (products.data || []).length,
          providers: (providers.data || []).length,
          users: (users.data || []).length,
          sales: salesData.length,
          revenue
        });
      } finally {
        setLoading(false);
      }
    }

    loadSummary();
  }, []);

  return { summary, loading };
}
