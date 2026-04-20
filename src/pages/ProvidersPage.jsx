import AlertMessage from '../components/common/AlertMessage';
import ConfirmButton from '../components/common/ConfirmButton';
import LoadingState from '../components/common/LoadingState';
import PageHeader from '../components/common/PageHeader';
import ProviderForm from '../components/forms/ProviderForm';
import useProvidersModule from '../hooks/useProvidersModule';

function ProvidersPage() {
  const {
    items: providers,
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
  } = useProvidersModule();

  return (
    <>
      <PageHeader
        title="Proveedores"
        description="Administra la informacion de contacto y ciudad de cada proveedor."
      />
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">{submitLabel}</h2>
              <AlertMessage variant="danger" message={submitError} />
              <AlertMessage variant="success" message={submitSuccess} />
              <ProviderForm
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
              <h2 className="h5 mb-3">Listado de proveedores</h2>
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
                        <th>Telefono</th>
                        <th>Correo</th>
                        <th>Ciudad</th>
                        <th className="text-end">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {providers.length > 0 ? (
                        providers.map((provider) => (
                          <tr key={provider.id}>
                            <td>{provider.id}</td>
                            <td>{provider.name}</td>
                            <td>{provider.phone}</td>
                            <td>{provider.email}</td>
                            <td>{provider.city}</td>
                            <td className="text-end">
                              <div className="d-inline-flex gap-2">
                                <button
                                  className="btn btn-outline-primary btn-sm"
                                  onClick={() => handleEdit(provider)}
                                >
                                  Editar
                                </button>
                                <ConfirmButton
                                  message="¿Deseas eliminar este proveedor?"
                                  onConfirm={() => handleDelete(provider.id, reload)}
                                >
                                  Eliminar
                                </ConfirmButton>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="text-center text-muted py-4">
                            No hay proveedores registrados.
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

export default ProvidersPage;
