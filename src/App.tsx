import { useMemo, useState } from "react"
import { Info } from "lucide-react"

import { cases } from "@/data/cases"
import { dict, type Lang } from "@/i18n"
import { Header } from "@/components/Header"
import { CaseCard } from "@/components/CaseCard"
import { CaseDetail } from "@/components/CaseDetail"
import { Assistant } from "@/components/Assistant"

export default function App() {
  const [lang, setLang] = useState<Lang>("en")
  const [selectedId, setSelectedId] = useState<string>(cases[0].id)
  const t = dict[lang]
  const selected = useMemo(
    () => cases.find((c) => c.id === selectedId) ?? cases[0],
    [selectedId]
  )

  return (
    <div className="min-h-screen">
      <Header
        t={t}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "en" ? "hi" : "en"))}
      />

      <main className="container space-y-6 py-6">
        <div className="flex items-start gap-2 rounded-md border bg-muted/40 p-3 text-sm text-muted-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{t.demoBanner}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          <section className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground">
              {t.casesTitle}
            </h2>
            <div className="space-y-2">
              {cases.map((c) => (
                <CaseCard
                  key={c.id}
                  c={c}
                  t={t}
                  lang={lang}
                  selected={c.id === selectedId}
                  onSelect={() => setSelectedId(c.id)}
                />
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <CaseDetail c={selected} t={t} lang={lang} />
            <Assistant c={selected} t={t} lang={lang} />
          </section>
        </div>

        <footer className="border-t pt-4 text-xs text-muted-foreground">
          {t.footer}
        </footer>
      </main>
    </div>
  )
}
