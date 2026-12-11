export function Card({
  as: Tag = 'div',
  featured = false,
  interactive = false,
  className = '',
  children,
  ...props
}) {
  const surfaceClass = featured ? 'glass-featured' : 'glass';
  const hoverClass = interactive ? 'glass-interactive' : '';

  return (
    <Tag
      className={`rounded-3xl ${surfaceClass} ${hoverClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  );
}
