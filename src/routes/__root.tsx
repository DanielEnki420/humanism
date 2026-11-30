import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

// Knappe Eigen-Übersetzung der 404-Seite (liegt außerhalb der i18n-Hauptdatei,
// damit der Fehlerfall keine zusätzlichen Imports/Datenwege braucht).
const NOT_FOUND_TEXT = {
  de: {
    title: "Seite nicht gefunden",
    body: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    home: "Zur Startseite",
  },
  en: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has been moved.",
    home: "Go home",
  },
  it: {
    title: "Pagina non trovata",
    body: "La pagina che cerchi non esiste o è stata spostata.",
    home: "Vai alla home",
  },
} as const;

function NotFoundComponent() {
  const search = useRouterState({ select: (s) => s.location.search }) as {
    lang?: string;
  };
  const lang = search.lang === "en" || search.lang === "it" ? search.lang : "de";
  const tr = NOT_FOUND_TEXT[lang];
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{tr.title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{tr.body}</p>
        <div className="mt-6">
          <Link
            to="/"
            search={{ lang: lang === "de" ? undefined : lang }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {tr.home}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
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
      { name: "color-scheme", content: "light dark" },
      { title: "Säkularer Humanismus – eine Einführung" },
      {
        name: "description",
        content:
          "Eine Einführung in den säkularen Humanismus: Prinzipien, Ethik ohne Gott, Ideengeschichte und Zahlen, mit geprüften Quellen.",
      },
      { name: "author", content: "Daniel Buttadauro" },
      { property: "og:title", content: "Säkularer Humanismus" },
      {
        property: "og:description",
        content: "Werte, Vernunft und Verantwortung – eine Einführung in den säkularen Humanismus.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "de_DE" },
      { property: "og:locale:alternate", content: "en_US" },
      { property: "og:locale:alternate", content: "it_IT" },
      { name: "theme-color", content: "#f7f3ea", media: "(prefers-color-scheme: light)" },
      { name: "theme-color", content: "#17211c", media: "(prefers-color-scheme: dark)" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Säkularer Humanismus" },
      {
        name: "twitter:description",
        content: "Werte, Vernunft und Verantwortung – eine Einführung in den säkularen Humanismus.",
      },
      { property: "og:image", content: "/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Humanitas – Säkularer Humanismus" },
      { name: "twitter:image", content: "/og-image.png" },
    ],
    links: [
      // Schriften vorab laden (latin-Subset) – beschleunigt den ersten Textrender (LCP).
      {
        rel: "preload",
        href: "/fonts/fraunces-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/inter-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// Wendet gespeichertes Farbschema & Sprache an, bevor React hydriert (verhindert Flackern).
const themeInitScript = `(function(){try{
  var t=localStorage.getItem('theme');
  var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;
  if(t==='dark'||(t===null&&prefersDark)){document.documentElement.classList.add('dark');}
  var l=localStorage.getItem('lang');
  if(l==='de'||l==='en'||l==='it'){document.documentElement.lang=l;}
}catch(e){}})();`;

function RootShell({ children }: { children: ReactNode }) {
  // Sprache serverseitig aus ?lang ableiten, damit SSR-HTML & Crawler die
  // richtige Sprache sehen (sonst stets "de"). Fallback: "de".
  const search = useRouterState({ select: (s) => s.location.search }) as {
    lang?: string;
  };
  const lang = search.lang === "en" || search.lang === "it" ? search.lang : "de";
  return (
    // suppressHydrationWarning: das No-Flash-Skript setzt vor der Hydration die
    // .dark-Klasse aus localStorage – ein erwarteter, gewollter Server/Client-Unterschied.
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Selbst gehostetes, cookieloses Umami (analytics.oli-vera.eu) —
            speichert keine Rohdaten-IP, keine Cookies, keine Cross-Site-ID.
            data-do-not-track respektiert den Browser-Header. */}
        <script
          defer
          src="https://analytics.oli-vera.eu/script.js"
          data-website-id="838c20e9-695b-40db-b953-19133c8194ee"
          data-do-not-track="true"
        />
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
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
