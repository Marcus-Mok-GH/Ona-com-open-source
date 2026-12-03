import { setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { AppConfig } from '@/utils/AppConfig';

type ISignUpPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function SignUpPage(props: ISignUpPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const signInPath = locale === AppConfig.defaultLocale ? '/sign-in' : `/${locale}/sign-in`;

  redirect(`${signInPath}?mode=sign-up`);
}
