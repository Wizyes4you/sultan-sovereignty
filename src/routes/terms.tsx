import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "شروط الخدمة — سلطان" },
      {
        name: "description",
        content: "شروط خدمة سلطان: السلوك الأخلاقي، وتكامل متصفح Pi، والاستخدام العادل.",
      },
      { property: "og:title", content: "شروط الخدمة — سلطان" },
      {
        property: "og:description",
        content: "شروط خدمة سلطان: السلوك الأخلاقي، وتكامل متصفح Pi، والاستخدام العادل.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: "https://sultan-sovereignty.vercel.app/terms" },
    ],
    links: [{ rel: "canonical", href: "https://sultan-sovereignty.vercel.app/terms" }],
  }),
  component: () => <LegalPage kind="terms" />,
});
