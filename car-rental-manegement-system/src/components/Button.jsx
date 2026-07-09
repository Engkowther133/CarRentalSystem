const variants = {
  primary: 'bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold',
  outline: 'border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-gray-900',
  ghost: 'text-gray-300 hover:text-white hover:bg-white/10',
  danger: 'bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/30',
  success: 'bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-white border border-green-500/30',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
}
