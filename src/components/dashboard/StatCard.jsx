function StatCard({ title, value, helper, accentClass }) {
  return (
    <div className="col-md-6 col-xl-3">
      <div className={`card border-0 shadow-sm h-100 stat-card ${accentClass}`}>
        <div className="card-body">
          <div className="stat-topline">{title}</div>
          <h2 className="stat-value mb-1">{value}</h2>
          <p className="stat-helper mb-0">{helper}</p>
        </div>
      </div>
    </div>
  );
}

export default StatCard;
