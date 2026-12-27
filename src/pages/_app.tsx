import ReferralCapture from '@/features/affiliate/ui/ReferralCapture';
import PreferredLocaleSync from "@/features/users/ui/PreferredLocaleSync";
import NotificationSound from '@/features/notifications/ui/NotificationSound';
import AnnouncementPopup from '@/features/announcements/ui/AnnouncementPopup';
import Hotjar from '@/features/analytics/ui/Hotjar';
import VisitTracker from '@/features/analytics/ui/VisitTracker';
import Footer from '@/shared/components/ui/Footer/Footer';
import Header from '@/shared/components/ui/Header/Header';
import Layout from '@/shared/components/ui/Layout/Layout';
import SiteSeo from '@/shared/components/seo/SiteSeo';
import '@/styles/globals.css';
import ReactQueryProvider from '@/utils/providers/QueryClientProvider';
import { HydrationBoundary, type DehydratedState } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import type { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import { Manrope, Poppins } from "next/font/google";
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';

const Toaster = dynamic(() => import('sonner').then((mod) => mod.Toaster), { ssr: false });

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["cyrillic"],
  variable: "--font-manrope",
  preload: false,
  display: "swap",
});

const i18nByLocale: Record<string, typeof i18n> = {};
const getI18n = (locale: string) =>
  (i18nByLocale[locale] ??= i18n.cloneInstance({ lng: locale, initImmediate: false }));

interface AppPageProps {
  dehydratedState?: DehydratedState;
  seoLocales?: string[];
}

function App({ Component, pageProps }: AppProps<AppPageProps>) {
  const router = useRouter();
  const { locale, pathname } = router;

  useEffect(() => {
    if (locale) {
      i18n.changeLanguage(locale);
    }
  }, [locale]);

  const noHeaderRoutes = ['/registration', '/login', '/forgot-password'];

  const showChrome = !noHeaderRoutes.includes(pathname);

  return (
    <ReactQueryProvider>
      <HydrationBoundary state={pageProps.dehydratedState}>
        <style jsx global>{`
          :root {
            --font-poppins: ${poppins.style.fontFamily};
            --font-manrope: ${manrope.style.fontFamily};
          }
        `}</style>
        <ThemeProvider attribute="class" defaultTheme="light">
          <I18nextProvider i18n={getI18n(locale ?? 'en')}>
            <Layout>
              <SiteSeo locales={pageProps.seoLocales} />
              {showChrome && <Header />}
              <div className="font-sans">
                <Component {...pageProps} />
              </div>
              {showChrome && <Footer />}
              <Toaster position="top-right" richColors offset={112} style={{ zIndex: 10001 }} />
              <Hotjar />
              <VisitTracker />
              <ReferralCapture />
              <PreferredLocaleSync />
              <NotificationSound />
              <AnnouncementPopup />
            </Layout>
          </I18nextProvider>
        </ThemeProvider>
      </HydrationBoundary>
    </ReactQueryProvider>
  );
}

export default App;