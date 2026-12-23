import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "سياسة الخصوصية — سلطان" },
      {
        name: "description",
        content:
          "سياسة خصوصية سلطان: المصادقة عبر شبكة Pi، والرعاية الأخلاقية للبيانات، وعدم تخزين المفاتيح الخاصة.",
      },
      { property: "og:title", content: "سياسة الخصوصية — سلطان" },
      {
        property: "og:description",
        content:
          "سياسة خصوصية سلطان: المصادقة عبر شبكة Pi، والرعاية الأخلاقية للبيانات، وعدم تخزين المفاتيح الخاصة.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: "https://sultan-sovereignty.vercel.app/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://sultan-sovereignty.vercel.app/privacy" }],
  }),
  component: () => <LegalPage kind="privacy" />,
});
