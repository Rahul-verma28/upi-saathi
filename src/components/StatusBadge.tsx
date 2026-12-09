import type { Dict } from "@/i18n"
import type { CaseStatus } from "@/data/cases"
import { Badge } from "@/components/ui/badge"

export function StatusBadge({
  status,
  t,
}: {
  status: CaseStatus
  t: Dict
}) {
  if (status === "failed") {
    return <Badge variant="destructive">{t.status.failed}</Badge>
  }
  if (status === "pending") {
    return <Badge variant="warning">{t.status.pending}</Badge>
  }
  return <Badge variant="success">{t.status.success}</Badge>
}
