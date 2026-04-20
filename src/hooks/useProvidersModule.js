import useCrudForm from './useCrudForm';
import useCrudResource from './useCrudResource';
import providersService from '../services/providersService';

const initialFormState = {
  name: '',
  phone: '',
  email: '',
  city: ''
};

export default function useProvidersModule() {
  const resource = useCrudResource(
    providersService,
    'No fue posible cargar los proveedores.'
  );

  const form = useCrudForm({
    service: providersService,
    initialFormState,
    emptyItem: () => initialFormState,
    mapItemToFormData: (provider) => ({
      name: provider.name || '',
      phone: provider.phone || '',
      email: provider.email || '',
      city: provider.city || ''
    }),
    createSuccessMessage: 'Proveedor creado correctamente.',
    updateSuccessMessage: 'Proveedor actualizado correctamente.',
    deleteSuccessMessage: 'Proveedor eliminado correctamente.',
    saveErrorMessage: 'No fue posible guardar el proveedor.',
    deleteErrorMessage: 'No fue posible eliminar el proveedor.',
    submitLabels: {
      create: 'Crear proveedor',
      edit: 'Actualizar proveedor'
    }
  });

  return { ...resource, ...form };
}
