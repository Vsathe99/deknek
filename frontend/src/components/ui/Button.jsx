import './Button.css';

export default function Button({
  children, type = 'button', variant = 'primary', size = 'md',
  isLoading = false, disabled = false, fullWidth = false, onClick, ...props
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size} ${fullWidth ? 'btn--full' : ''}`}
      disabled={disabled || isLoading}
      onClick={onClick}
      {...props}
    >
      {isLoading ? (
        <span className="btn__loader">
          <span className="btn__spinner" />
          <span>Please wait...</span>
        </span>
      ) : children}
    </button>
  );
}
