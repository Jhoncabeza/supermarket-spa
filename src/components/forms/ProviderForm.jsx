function ProviderForm({
  formData,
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
        <input className="form-control" name="name" value={formData.name} onChange={onChange} required />
      </div>
      <div className="col-md-6">
        <label className="form-label">Telefono</label>
        <input className="form-control" name="phone" value={formData.phone} onChange={onChange} required />
      </div>
      <div className="col-md-6">
        <label className="form-label">Correo</label>
        <input type="email" className="form-control" name="email" value={formData.email} onChange={onChange} required />
      </div>
      <div className="col-md-6">
        <label className="form-label">Ciudad</label>
        <input className="form-control" name="city" value={formData.city} onChange={onChange} required />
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

export default ProviderForm;
