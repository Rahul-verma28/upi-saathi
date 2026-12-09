import { Languages, Sparkles } from "lucide-react"

import type { Dict, Lang } from "@/i18n"
import { Button } from "@/components/ui/button"

export function Header({
  t,
  lang,
  onToggleLang,
}: {
  t: Dict
  lang: Lang
  onToggleLang: () => void
}) {
  return (
    <header className="border-b">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          <span className="font-semibold">{t.appName}</span>
          <span className="hidden text-sm text-muted-foreground sm:inline">
            {t.tagline}
          </span>
        </div>
        <Button variant="outline" size="sm" onClick={onToggleLang}>
          <Languages className="h-4 w-4" />
          {lang === "en" ? "हिंदी" : "English"}
        </Button>
      </div>
    </header>
  )
}
