import LoadingState from '../components/common/LoadingState';
import PageHeader from '../components/common/PageHeader';
import StatCard from '../components/dashboard/StatCard';
import useDashboardSummary from '../hooks/useDashboardSummary';
import { formatCurrency } from '../utils/format';

function DashboardPage() {
  const { summary, loading } = useDashboardSummary();

  return (
    <>
      <PageHeader
        title="Panel principal"
        description="Gestiona productos, proveedores, usuarios y ventas desde una sola aplicacion React."
      />
      {loading ? (
        <LoadingState label="Construyendo el resumen del sistema..." />
      ) : (
        <>
          <div className="row g-4 mb-4">
            <StatCard
              title="Productos"
              value={summary.products}
              helper="Registros disponibles para la venta"
              accentClass="accent-products"
            />
            <StatCard
              title="Proveedores"
              value={summary.providers}
              helper="Aliados comerciales activos en la base de datos"
              accentClass="accent-providers"
            />
            <StatCard
              title="Usuarios"
              value={summary.users}
              helper="Personal con acceso al sistema"
              accentClass="accent-users"
            />
            <StatCard
              title="Ventas"
              value={summary.sales}
              helper={`Ingresos acumulados: ${formatCurrency(summary.revenue)}`}
              accentClass="accent-sales"
            />
          </div>
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5">Arquitectura propuesta</h2>
              <p className="mb-2">
                La SPA esta organizada por modulos y reutiliza servicios Axios, hooks y formularios para mantener la logica separada de la vista.
              </p>
              <p className="mb-0 text-muted">
                Cada modulo consume la API REST del backend, muestra tablas Bootstrap y permite operaciones CRUD sin recargar la pagina.
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default DashboardPage;
