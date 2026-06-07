export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box">
      <span className="error-icon"></span>
      <p className="error-text">{message}</p>
      {onRetry && (
        <button className="btn-primary" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}
