function PageHeader({ title, description }) {
  return (
    <div className="page-hero mb-4 mb-lg-5">
      <div className="row align-items-center g-3">
        <div className="col-lg-8">
          <span className="eyebrow">Panel de administracion</span>
          <h1 className="page-title mb-2">{title}</h1>
          <p className="page-description mb-0">{description}</p>
        </div>
        <div className="col-lg-4">
          <div className="hero-badge">
            <strong>React SPA</strong>
            <span>Axios + Bootstrap + React Router</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageHeader;
