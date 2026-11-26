'use client';
import Link from 'next/link';
import type { ComponentProps } from 'react';
import { useSite } from './SiteProvider';

type Props = Omit<ComponentProps<typeof Link>, 'href'> & { href: string };

/** Next <Link> that routes through the curtain transition. Modifier-clicks behave natively. */
export default function TLink({ href, onClick, ...rest }: Props) {
  const { navigate } = useSite();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    />
  );
}
