// Sovereign status endpoint for the Sultan app.
// Returns a read-only "harmonic" descriptor (114 surahs × π × pyramid prop),
// the 2.5% reconstruction split constant, and the active covenant directive
// (mode, primary language, support layer, locked terms, locales, citation rule).
// No secrets, no writes.
import { createFileRoute } from "@tanstack/react-router";
import { COVENANT } from "@/lib/covenant";
import { citationRange, QURAN_LIST } from "@/lib/quran";

const QURAN_SURAHS = 114;
const PI_VALUE = 3.14159265359;
const PYRAMID_PROP = 1.571;
const RECONSTRUCTION_SPLIT = 0.025;

export const Route = createFileRoute("/api/sultan-core")({
  server: {
    handlers: {
      GET: async () => {
        const harmonicFrequency = QURAN_SURAHS * PI_VALUE * PYRAMID_PROP;
        return Response.json({
          status: "active",
          rule: "Kun Faya Kun Yass",
          platform: "باي نيتورك",
          application: COVENANT.lockedTerms.brand,
          frequency: harmonicFrequency,
          reconstruction_split: RECONSTRUCTION_SPLIT,
          covenant: {
            app: COVENANT.app,
            mode: COVENANT.mode,
            primary_language: COVENANT.primaryLanguageName,
            support_layer: COVENANT.supportLayer,
            locked_terms: COVENANT.lockedTerms,
            locales: COVENANT.locales,
            quran_citation_required: COVENANT.quranCitationRequired,
            rtl_for_arabic: COVENANT.rtlForArabic,
          },
          citations: QURAN_LIST.map((citation) => ({
            id: citation.id,
            surah: citation.surah,
            ayah: citationRange(citation),
          })),
          timestamp: new Date().toISOString(),
        });
      },
    },
  },
});
