function AlertMessage({ variant = 'info', message }) {
  if (!message) {
    return null;
  }

  return <div className={`alert app-alert alert-${variant}`}>{message}</div>;
}

export default AlertMessage;
