'use client';

import React from 'react';
import Link from 'next/link';

interface TrackedLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  eventName: string;
  eventParams?: Record<string, unknown>;
}

export default function TrackedLink({
  href,
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }
  };

  const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.includes('wa.me');

  if (isExternal) {
    return (
      <a
        href={href}
        onClick={handleClick}
        data-analytics-event={eventName}
        data-analytics-event-params={JSON.stringify(eventParams || {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      data-analytics-event={eventName}
      data-analytics-event-params={JSON.stringify(eventParams || {})}
      {...props}
    >
      {children}
    </Link>
  );
}
