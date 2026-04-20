import AlertMessage from '../components/common/AlertMessage';
import ConfirmButton from '../components/common/ConfirmButton';
import LoadingState from '../components/common/LoadingState';
import PageHeader from '../components/common/PageHeader';
import UserForm from '../components/forms/UserForm';
import useUsersModule from '../hooks/useUsersModule';

function UsersPage() {
  const {
    items: users,
    loading,
    error,
    reload,
    formData,
    editingItem,
    submitError,
    submitSuccess,
    saving,
    submitLabel,
    handleChange,
    handleEdit,
    handleSubmit,
    handleDelete,
    resetForm
  } = useUsersModule();

  return (
    <>
      <PageHeader
        title="Usuarios"
        description="Gestiona el personal que opera el sistema y sus roles."
      />
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">{submitLabel}</h2>
              <AlertMessage variant="danger" message={submitError} />
              <AlertMessage variant="success" message={submitSuccess} />
              <UserForm
                formData={formData}
                loading={saving}
                submitLabel={submitLabel}
                onChange={handleChange}
                onSubmit={(event) => handleSubmit(event, reload)}
                onCancel={resetForm}
                isEditing={Boolean(editingItem)}
              />
            </div>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">Listado de usuarios</h2>
              <AlertMessage variant="danger" message={error} />
              {loading ? (
                <LoadingState />
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>Rol</th>
                        <th className="text-end">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.length > 0 ? (
                        users.map((user) => (
                          <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td className="text-capitalize">{user.role}</td>
                            <td className="text-end">
                              <div className="d-inline-flex gap-2">
                                <button
                                  className="btn btn-outline-primary btn-sm"
                                  onClick={() => handleEdit(user)}
                                >
                                  Editar
                                </button>
                                <ConfirmButton
                                  message="¿Deseas eliminar este usuario?"
                                  onConfirm={() => handleDelete(user.id, reload)}
                                >
                                  Eliminar
                                </ConfirmButton>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center text-muted py-4">
                            No hay usuarios registrados.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default UsersPage;
