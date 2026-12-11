import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'btn-primary-gradient inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-[-0.01em]',
  secondary:
    'inline-flex items-center justify-center gap-2 rounded-full border border-border-default bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-border-strong hover:bg-raised',
  link: 'inline-flex items-center gap-1.5 text-sm font-medium text-accent-text transition-colors hover:text-ink',
};

export function Button({
  variant = 'primary',
  href,
  to,
  external = false,
  className = '',
  children,
  ...props
}) {
  const classes = `${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
