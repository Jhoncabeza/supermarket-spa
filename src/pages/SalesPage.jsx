import AlertMessage from '../components/common/AlertMessage';
import ConfirmButton from '../components/common/ConfirmButton';
import LoadingState from '../components/common/LoadingState';
import PageHeader from '../components/common/PageHeader';
import SaleForm from '../components/forms/SaleForm';
import useSalesModule from '../hooks/useSalesModule';
import { formatCurrency, formatDateTime } from '../utils/format';

function SalesPage() {
  const {
    items: sales,
    loading,
    error,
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
  } = useSalesModule();

  return (
    <>
      <PageHeader
        title="Ventas"
        description="Registra ventas con detalle de productos y consulta el historial generado por la API."
      />
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">{submitLabel}</h2>
              <AlertMessage variant="danger" message={catalogError || submitError} />
              <AlertMessage variant="success" message={submitSuccess} />
              <SaleForm
                formData={formData}
                users={users}
                products={products}
                loading={saving}
                submitLabel={submitLabel}
                onChange={handleChange}
                onDetailChange={handleDetailChange}
                onAddDetail={handleAddDetail}
                onRemoveDetail={handleRemoveDetail}
                onSubmit={handleSubmit}
                onCancel={resetForm}
                isEditing={Boolean(editingSale)}
              />
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">Listado de ventas</h2>
              <AlertMessage variant="danger" message={error} />
              {loading ? (
                <LoadingState />
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Usuario</th>
                        <th>Fecha</th>
                        <th>Total</th>
                        <th>Detalles</th>
                        <th className="text-end">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sales.length > 0 ? (
                        sales.map((sale) => (
                          <tr key={sale.id}>
                            <td>{sale.id}</td>
                            <td>{sale.user?.name || `Usuario #${sale.userId}`}</td>
                            <td>{formatDateTime(sale.date)}</td>
                            <td>{formatCurrency(sale.total)}</td>
                            <td>
                              <div className="small">
                                {sale.details?.length ? (
                                  sale.details.map((detail) => (
                                    <div key={detail.id}>
                                      {detail.product?.name || `Producto #${detail.productId}`} x {detail.quantity}
                                    </div>
                                  ))
                                ) : (
                                  <span className="text-muted">Sin detalles</span>
                                )}
                              </div>
                            </td>
                            <td className="text-end">
                              <div className="d-inline-flex gap-2">
                                <button
                                  className="btn btn-outline-primary btn-sm"
                                  onClick={() => handleEdit(sale)}
                                >
                                  Editar
                                </button>
                                <ConfirmButton
                                  message="¿Deseas eliminar esta venta? Esto devolvera stock a los productos."
                                  onConfirm={() => handleDelete(sale.id)}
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
                            No hay ventas registradas.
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

export default SalesPage;
