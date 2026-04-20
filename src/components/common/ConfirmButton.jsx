function ConfirmButton({
  message,
  onConfirm,
  className = 'btn btn-outline-danger btn-sm',
  children
}) {
  const handleClick = () => {
    if (window.confirm(message)) {
      onConfirm();
    }
  };

  return (
    <button type="button" className={className} onClick={handleClick}>
      {children}
    </button>
  );
}

export default ConfirmButton;
