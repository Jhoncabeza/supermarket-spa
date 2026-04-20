function LoadingState({ label = 'Cargando informacion...' }) {
  return (
    <div className="d-flex align-items-center gap-3 py-4">
      <div className="spinner-border text-primary" role="status" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export default LoadingState;
