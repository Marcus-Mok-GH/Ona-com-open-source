'use client';

import type { ReactNode } from 'react';

type GetStartedLinkProps = {
  children: ReactNode;
  className?: string;
  locale: string;
};

function getReturnTo(locale: string) {
  return locale === 'en' ? '/dashboard' : `/${locale}/dashboard`;
}

function getSignInPath(locale: string) {
  return locale === 'en' ? '/sign-in' : `/${locale}/sign-in`;
}

export function GetStartedLink({ children, className, locale }: GetStartedLinkProps) {
  const returnTo = getReturnTo(locale);
  const signUpHref = `${getSignInPath(locale)}?mode=sign-up&returnTo=${encodeURIComponent(returnTo)}`;

  return (
    <a
      href={signUpHref}
      target="_top"
      rel="noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}