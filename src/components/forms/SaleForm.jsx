function SaleForm({
  formData,
  users,
  products,
  loading,
  submitLabel,
  onChange,
  onDetailChange,
  onAddDetail,
  onRemoveDetail,
  onSubmit,
  onCancel,
  isEditing
}) {
  return (
    <form onSubmit={onSubmit} className="row g-3">
      <div className="col-md-6">
        <label className="form-label">Usuario</label>
        <select className="form-select" name="userId" value={formData.userId} onChange={onChange} required>
          <option value="">Selecciona un usuario</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name} - {user.role}
            </option>
          ))}
        </select>
      </div>
      <div className="col-md-6">
        <label className="form-label">Fecha</label>
        <input
          type="datetime-local"
          className="form-control"
          name="date"
          value={formData.date}
          onChange={onChange}
          required
        />
      </div>
      <div className="col-12">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <label className="form-label mb-0">Detalles de la venta</label>
          {!isEditing && (
            <button type="button" className="btn btn-outline-primary btn-sm" onClick={onAddDetail}>
              Agregar producto
            </button>
          )}
        </div>
        <div className="vstack gap-3">
          {formData.details.map((detail, index) => (
            <div key={`${detail.productId}-${index}`} className="border rounded p-3 bg-light">
              <div className="row g-3 align-items-end">
                <div className="col-md-5">
                  <label className="form-label">Producto</label>
                  <select
                    className="form-select"
                    value={detail.productId}
                    onChange={(event) => onDetailChange(index, 'productId', event.target.value)}
                    required
                    disabled={isEditing}
                  >
                    <option value="">Selecciona un producto</option>
                    {products.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Cantidad</label>
                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    value={detail.quantity}
                    onChange={(event) => onDetailChange(index, 'quantity', event.target.value)}
                    required
                    disabled={isEditing}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Precio</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    className="form-control"
                    value={detail.price}
                    readOnly
                    disabled
                  />
                </div>
                <div className="col-md-1 d-grid">
                  {!isEditing && formData.details.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => onRemoveDetail(index)}
                    >
                      X
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        {isEditing && (
          <small className="text-muted d-block mt-2">
            En el backend actual solo se pueden editar usuario y fecha; los detalles se crean al registrar la venta.
          </small>
        )}
      </div>
      <div className="col-12 d-flex gap-2">
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Guardando...' : submitLabel}
        </button>
        {isEditing && (
          <button className="btn btn-outline-secondary" type="button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default SaleForm;
