import { useCallback, useEffect, useState } from 'react';
import { getApiError } from '../services/api';
import productsService from '../services/productsService';
import providersService from '../services/providersService';
import useCrudForm from './useCrudForm';
import useCrudResource from './useCrudResource';

const initialFormState = {
  name: '',
  description: '',
  price: '',
  stock: '',
  providerId: ''
};

export default function useProductsModule() {
  const resource = useCrudResource(
    productsService,
    'No fue posible cargar los productos.'
  );
  const [providers, setProviders] = useState([]);
  const [providersError, setProvidersError] = useState('');

  const loadProviders = useCallback(async () => {
    try {
      const response = await providersService.list();
      setProviders(response.data || []);
    } catch (err) {
      setProvidersError(getApiError(err, 'No fue posible cargar los proveedores.'));
    }
  }, []);

  useEffect(() => {
    loadProviders();
  }, [loadProviders]);

  const form = useCrudForm({
    service: productsService,
    initialFormState,
    emptyItem: () => initialFormState,
    buildPayload: (formData) => ({
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      providerId: Number(formData.providerId)
    }),
    mapItemToFormData: (product) => ({
      name: product.name || '',
      description: product.description || '',
      price: product.price || '',
      stock: product.stock || '',
      providerId: String(product.providerId || '')
    }),
    createSuccessMessage: 'Producto creado correctamente.',
    updateSuccessMessage: 'Producto actualizado correctamente.',
    deleteSuccessMessage: 'Producto eliminado correctamente.',
    saveErrorMessage: 'No fue posible guardar el producto.',
    deleteErrorMessage: 'No fue posible eliminar el producto.',
    submitLabels: {
      create: 'Crear producto',
      edit: 'Actualizar producto'
    }
  });

  return { ...resource, ...form, providers, providersError };
}
