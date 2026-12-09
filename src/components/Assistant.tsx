import { useEffect, useRef, useState } from "react"
import { Bot, CheckCircle2, Send, User } from "lucide-react"

import type { Dict, Lang } from "@/i18n"
import type { PaymentCase } from "@/data/cases"
import { askSaathi, nextSteps, quickChips } from "@/ai/engine"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

type Msg = { role: "user" | "ai"; text: string }

export function Assistant({
  c,
  t,
  lang,
}: {
  c: PaymentCase
  t: Dict
  lang: Lang
}) {
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Reset the chat when the selected case changes.
  useEffect(() => {
    setMsgs([])
    setTyping(false)
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [c.id])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [msgs, typing])

  const ask = (question: string) => {
    const q = question.trim()
    if (!q || typing) return
    setMsgs((m) => [...m, { role: "user", text: q }])
    setInput("")
    setTyping(true)
    timerRef.current = setTimeout(() => {
      setMsgs((m) => [...m, { role: "ai", text: askSaathi(q, c, lang) }])
      setTyping(false)
    }, 900)
  }

  const steps = nextSteps(c, lang)
  const chips = quickChips(c)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5" />
          <CardTitle className="text-lg">{t.assistant.title}</CardTitle>
        </div>
        <CardDescription>{t.assistant.subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-2">
          {steps.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
              <span>{s}</span>
            </li>
          ))}
        </ul>

        <Separator />

        <div className="text-sm font-medium">{t.assistant.chatTitle}</div>

        <div className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <Button
              key={chip.en}
              variant="outline"
              size="sm"
              onClick={() => ask(chip[lang])}
            >
              {chip[lang]}
            </Button>
          ))}
        </div>

        <div className="max-h-64 space-y-3 overflow-y-auto rounded-md border bg-muted/40 p-3">
          {msgs.length === 0 && !typing && (
            <p className="text-sm text-muted-foreground">
              {t.assistant.chipsTitle}
            </p>
          )}
          {msgs.map((m, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              {m.role === "ai" ? (
                <Bot className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <User className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              )}
              <p>{m.text}</p>
            </div>
          ))}
          {typing && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Bot className="h-4 w-4" />
              <span>{t.assistant.typing}</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            ask(input)
          }}
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.assistant.placeholder}
          />
          <Button type="submit" size="icon" disabled={typing}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
