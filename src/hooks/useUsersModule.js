import useCrudForm from './useCrudForm';
import useCrudResource from './useCrudResource';
import usersService from '../services/usersService';

const initialFormState = {
  name: '',
  email: '',
  role: ''
};

export default function useUsersModule() {
  const resource = useCrudResource(
    usersService,
    'No fue posible cargar los usuarios.'
  );

  const form = useCrudForm({
    service: usersService,
    initialFormState,
    emptyItem: () => initialFormState,
    mapItemToFormData: (user) => ({
      name: user.name || '',
      email: user.email || '',
      role: user.role || ''
    }),
    createSuccessMessage: 'Usuario creado correctamente.',
    updateSuccessMessage: 'Usuario actualizado correctamente.',
    deleteSuccessMessage: 'Usuario eliminado correctamente.',
    saveErrorMessage: 'No fue posible guardar el usuario.',
    deleteErrorMessage: 'No fue posible eliminar el usuario.',
    submitLabels: {
      create: 'Crear usuario',
      edit: 'Actualizar usuario'
    }
  });

  return { ...resource, ...form };
}
