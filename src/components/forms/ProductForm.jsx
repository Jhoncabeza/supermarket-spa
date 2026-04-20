function ProductForm({
  formData,
  providers,
  loading,
  submitLabel,
  onChange,
  onSubmit,
  onCancel,
  isEditing
}) {
  return (
    <form onSubmit={onSubmit} className="row g-3">
      <div className="col-md-6">
        <label className="form-label">Nombre</label>
        <input
          className="form-control"
          name="name"
          value={formData.name}
          onChange={onChange}
          required
        />
      </div>
      <div className="col-md-6">
        <label className="form-label">Proveedor</label>
        <select
          className="form-select"
          name="providerId"
          value={formData.providerId}
          onChange={onChange}
          required
        >
          <option value="">Selecciona un proveedor</option>
          {providers.map((provider) => (
            <option key={provider.id} value={provider.id}>
              {provider.name}
            </option>
          ))}
        </select>
      </div>
      <div className="col-md-6">
        <label className="form-label">Precio</label>
        <input
          type="number"
          step="0.01"
          min="0.01"
          className="form-control"
          name="price"
          value={formData.price}
          onChange={onChange}
          required
        />
      </div>
      <div className="col-md-6">
        <label className="form-label">Stock</label>
        <input
          type="number"
          min="0"
          className="form-control"
          name="stock"
          value={formData.stock}
          onChange={onChange}
          required
        />
      </div>
      <div className="col-12">
        <label className="form-label">Descripcion</label>
        <textarea
          className="form-control"
          rows="3"
          name="description"
          value={formData.description}
          onChange={onChange}
          required
        />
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

export default ProductForm;
