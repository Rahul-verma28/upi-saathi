import type { Dict, Lang } from "@/i18n"
import type { PaymentCase } from "@/data/cases"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { StatusBadge } from "@/components/StatusBadge"

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  )
}

export function CaseDetail({
  c,
  t,
  lang,
}: {
  c: PaymentCase
  t: Dict
  lang: Lang
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-lg">
            ₹{c.amount.toLocaleString("en-IN")} · {c.payee}
          </CardTitle>
          <StatusBadge status={c.status} t={t} />
        </div>
        <CardDescription>{c.reason[lang]}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <Row label={t.detail.vpa} value={c.vpa} />
        <Row label={t.detail.bank} value={c.bank} />
        <Row label={t.detail.time} value={c.time[lang]} />
        <Row label={t.detail.ref} value={c.utr} />
        <Separator className="!my-3" />
        <Row
          label={t.detail.amount}
          value={"₹" + c.amount.toLocaleString("en-IN")}
        />
      </CardContent>
    </Card>
  )
}
