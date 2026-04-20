import AlertMessage from '../components/common/AlertMessage';
import ConfirmButton from '../components/common/ConfirmButton';
import LoadingState from '../components/common/LoadingState';
import PageHeader from '../components/common/PageHeader';
import ProductForm from '../components/forms/ProductForm';
import useProductsModule from '../hooks/useProductsModule';
import { formatCurrency } from '../utils/format';

function ProductsPage() {
  const {
    items: products,
    loading,
    error,
    reload,
    providers,
    providersError,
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
  } = useProductsModule();

  return (
    <>
      <PageHeader
        title="Productos"
        description="Administra inventario, precio, descripcion y proveedor asociado."
      />
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">{submitLabel}</h2>
              <AlertMessage variant="danger" message={providersError || submitError} />
              <AlertMessage variant="success" message={submitSuccess} />
              <ProductForm
                formData={formData}
                providers={providers}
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
              <h2 className="h5 mb-3">Listado de productos</h2>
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
                        <th>Descripcion</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Proveedor ID</th>
                        <th className="text-end">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.length > 0 ? (
                        products.map((product) => (
                          <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.description}</td>
                            <td>{formatCurrency(product.price)}</td>
                            <td>{product.stock}</td>
                            <td>{product.providerId}</td>
                            <td className="text-end">
                              <div className="d-inline-flex gap-2">
                                <button
                                  className="btn btn-outline-primary btn-sm"
                                  onClick={() => handleEdit(product)}
                                >
                                  Editar
                                </button>
                                <ConfirmButton
                                  message="¿Deseas eliminar este producto?"
                                  onConfirm={() => handleDelete(product.id, reload)}
                                >
                                  Eliminar
                                </ConfirmButton>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="text-center text-muted py-4">
                            No hay productos registrados.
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

export default ProductsPage;
