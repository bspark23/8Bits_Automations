import Link from 'next/link';

export function ActionLink({
  href,
  title,
  className,
  target,
  children,
}: {
  href: string;
  title?: string;
  className?: string;
  target?: string;
  children?: React.ReactNode;
}) {
  const external = /^(https?:|mailto:|tel:)/i.test(href);
  const content = children ?? title ?? href;

  if (external) {
    return (
      <a
        href={href}
        className={className}
        target={target}
        rel={target === '_blank' ? 'noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className} target={target}>
      {content}
    </Link>
  );
}
