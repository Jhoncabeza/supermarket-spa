const roles = ['administrador', 'cajero', 'vendedor', 'supervisor'];

function UserForm({ formData, loading, submitLabel, onChange, onSubmit, onCancel, isEditing }) {
  return (
    <form onSubmit={onSubmit} className="row g-3">
      <div className="col-md-6">
        <label className="form-label">Nombre</label>
        <input className="form-control" name="name" value={formData.name} onChange={onChange} required />
      </div>
      <div className="col-md-6">
        <label className="form-label">Correo</label>
        <input type="email" className="form-control" name="email" value={formData.email} onChange={onChange} required />
      </div>
      <div className="col-md-6">
        <label className="form-label">Rol</label>
        <select className="form-select" name="role" value={formData.role} onChange={onChange} required>
          <option value="">Selecciona un rol</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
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

export default UserForm;
