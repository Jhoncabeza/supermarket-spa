import { useCallback, useEffect, useMemo, useState } from 'react';
import { getApiError } from '../services/api';
import productsService from '../services/productsService';
import salesService from '../services/salesService';
import usersService from '../services/usersService';
import useCrudResource from './useCrudResource';
import { toDatetimeLocalValue } from '../utils/format';

const createInitialFormState = () => ({
  userId: '',
  date: toDatetimeLocalValue(new Date()),
  details: [
    {
      productId: '',
      quantity: '1',
      price: ''
    }
  ]
});

export default function useSalesModule() {
  const resource = useCrudResource(
    salesService,
    'No fue posible cargar las ventas.'
  );
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [catalogError, setCatalogError] = useState('');
  const [formData, setFormData] = useState(createInitialFormState);
  const [editingSale, setEditingSale] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  const loadCatalogs = useCallback(async () => {
    try {
      const [usersResponse, productsResponse] = await Promise.all([
        usersService.list(),
        productsService.list()
      ]);

      setUsers(usersResponse.data || []);
      setProducts(productsResponse.data || []);
    } catch (err) {
      setCatalogError(getApiError(err, 'No fue posible cargar usuarios y productos.'));
    }
  }, []);

  useEffect(() => {
    loadCatalogs();
  }, [loadCatalogs]);

  const submitLabel = useMemo(
    () => (editingSale ? 'Actualizar venta' : 'Crear venta'),
    [editingSale]
  );

  const clearFeedback = () => {
    setSubmitError('');
    setSubmitSuccess('');
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleDetailChange = (detailIndex, field, value) => {
    const normalizedValue =
      field === 'productId'
        ? value
        : field === 'quantity'
          ? value
          : value;

    setFormData((current) => ({
      ...current,
      details: current.details.map((detail, index) =>
        index === detailIndex
          ? {
              ...detail,
              [field]: normalizedValue,
              ...(field === 'productId'
                ? {
                    price:
                      products.find((product) => String(product.id) === String(value))?.price || ''
                  }
                : {})
            }
          : detail
      )
    }));
  };

  const handleAddDetail = () => {
    setFormData((current) => ({
      ...current,
      details: [
        ...current.details,
        {
          productId: '',
          quantity: '1',
          price: ''
        }
      ]
    }));
  };

  const handleRemoveDetail = (detailIndex) => {
    setFormData((current) => ({
      ...current,
      details: current.details.filter((_, index) => index !== detailIndex)
    }));
  };

  const resetForm = () => {
    setFormData(createInitialFormState());
    setEditingSale(null);
    clearFeedback();
  };

  const buildCreatePayload = () => ({
    userId: Number(formData.userId),
    date: new Date(formData.date).toISOString(),
    details: formData.details.map((detail) => ({
      productId: Number(detail.productId),
      quantity: Number(detail.quantity),
      price: Number(detail.price)
    }))
  });

  const buildUpdatePayload = () => ({
    userId: Number(formData.userId),
    date: new Date(formData.date).toISOString()
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    clearFeedback();

    try {
      if (editingSale) {
        await salesService.update(editingSale.id, buildUpdatePayload());
        setSubmitSuccess('Venta actualizada correctamente.');
      } else {
        await salesService.create(buildCreatePayload());
        setSubmitSuccess('Venta creada correctamente.');
      }

      setFormData(createInitialFormState());
      setEditingSale(null);
      await resource.reload();
    } catch (err) {
      setSubmitError(getApiError(err, 'No fue posible guardar la venta.'));
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (sale) => {
    setEditingSale(sale);
    setFormData({
      userId: String(sale.userId || ''),
      date: toDatetimeLocalValue(sale.date),
      details:
        sale.details?.length > 0
          ? sale.details.map((detail) => ({
              productId: String(detail.productId || ''),
              quantity: String(detail.quantity || 1),
              price: detail.price || ''
            }))
          : createInitialFormState().details
    });
    clearFeedback();
  };

  const handleDelete = async (saleId) => {
    clearFeedback();

    try {
      await salesService.remove(saleId);
      setSubmitSuccess('Venta eliminada correctamente.');
      await resource.reload();
    } catch (err) {
      setSubmitError(getApiError(err, 'No fue posible eliminar la venta.'));
    }
  };

  return {
    ...resource,
    users,
    products,
    catalogError,
    formData,
    editingSale,
    submitError,
    submitSuccess,
    saving,
    submitLabel,
    handleChange,
    handleDetailChange,
    handleAddDetail,
    handleRemoveDetail,
    handleSubmit,
    handleEdit,
    handleDelete,
    resetForm
  };
}
