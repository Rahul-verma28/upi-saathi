import type { Dict, Lang } from "@/i18n"
import type { PaymentCase } from "@/data/cases"
import { cn } from "@/lib/utils"
import { StatusBadge } from "@/components/StatusBadge"

export function CaseCard({
  c,
  t,
  lang,
  selected,
  onSelect,
}: {
  c: PaymentCase
  t: Dict
  lang: Lang
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "w-full rounded-lg border bg-card p-3 text-left transition-colors hover:bg-accent",
        selected && "border-foreground"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-sm font-medium">{c.payee}</span>
        <StatusBadge status={c.status} t={t} />
      </div>
      <div className="mt-1 flex items-center justify-between text-sm text-muted-foreground">
        <span>₹{c.amount.toLocaleString("en-IN")}</span>
        <span className="text-xs">{c.time[lang]}</span>
      </div>
    </button>
  )
}
