import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { LocaleProvider } from "@/components/LocaleProvider";
import { COVENANT } from "@/lib/covenant";

function NotFoundComponent() {
  return (
    <div
      dir="rtl"
      lang="ar"
      className="sultan-bg flex min-h-screen items-center justify-center px-4 text-white"
    >
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-[#f5d27a]">404</h1>
        <h2 className="mt-4 text-xl font-semibold">الصفحة غير موجودة</h2>
        <p className="mt-2 text-sm leading-7 text-white/55">
          الصفحة التي تبحث عنها غير متاحة أو نُقلت. يمكنك العودة إلى {COVENANT.lockedTerms.brand}.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="sultan-gold-btn inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm"
          >
            العودة إلى {COVENANT.lockedTerms.brand}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div
      dir="rtl"
      lang="ar"
      className="sultan-bg flex min-h-screen items-center justify-center px-4 text-white"
    >
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">تعذّر تحميل الصفحة</h1>
        <p className="mt-2 text-sm leading-7 text-white/55">
          حدث خطأ من جهتنا. يمكنك إعادة المحاولة أو العودة إلى الصفحة الرئيسية.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="sultan-gold-btn inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm"
          >
            إعادة المحاولة
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
          >
            الصفحة الرئيسية
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "سلطان — كن فيكون يس | السيادة المبينة" },
      { property: "og:site_name", content: COVENANT.lockedTerms.brand },
      { property: "og:locale", content: "ar_AR" },
      { name: "theme-color", content: "#07111d" },
      {
        name: "description",
        content:
          "سلطان: منظومة سيادية واحدة على شبكة Pi بوضع «كن فيكون يس»، مع طبقة دعم «هارون» للوضوح والتحقق، وكل آية قرآنية تُذكر بمرجعها.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [{ src: "https://sdk.minepi.com/pi-sdk.js" }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  // Arabic (ar-Mubin) is the primary language; LocaleProvider updates lang/dir on switch.
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LocaleProvider>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </LocaleProvider>
    </QueryClientProvider>
  );
}
