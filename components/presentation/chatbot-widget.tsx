"use client"

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react"
import { Bot, MessageCircle, Send, X } from "lucide-react"

type ChatRole = "user" | "assistant"

type ChatMessage = {
  role: ChatRole
  content: string
}

const stripThinkTags = (text: string) =>
  text.replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/<\/?think>/gi, "").trim()

const renderBoldText = (line: string): ReactNode[] => {
  const parts = line.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={index}>{part.slice(2, -2)}</strong>
    }
    return <span key={index}>{part}</span>
  })
}

const renderMessageContent = (text: string) => {
  const cleaned = stripThinkTags(text)
  if (!cleaned) return null
  const lines = cleaned.split("\n")
  return lines.map((line, index) => (
    <p key={index} className={index === 0 ? "" : "mt-1"}>
      {renderBoldText(line)}
    </p>
  ))
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    role: "assistant",
    content: "Chào bạn. Mình đang là trợ lý thuyết trình, bạn có thể hỏi về nội dung các phần I-VII.",
  },
]

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [showTrigger, setShowTrigger] = useState(true)
  const [draft, setDraft] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined

    if (isOpen) {
      setShowTrigger(false)
    } else {
      timeoutId = setTimeout(() => setShowTrigger(true), 220)
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [isOpen])

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("chatbot:toggle", { detail: { open: isOpen } }))
    return () => {
      window.dispatchEvent(new CustomEvent("chatbot:toggle", { detail: { open: false } }))
    }
  }, [isOpen])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages, isLoading])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const content = draft.trim()
    if (!content || isLoading) return

    const userMessage: ChatMessage = { role: "user", content }
    setDraft("")
    setIsLoading(true)
    setMessages((prev) => [...prev, userMessage, { role: "assistant", content: "" }])

    try {
      const requestMessages = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }))

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: requestMessages }),
      })

      if (!response.ok || !response.body) {
        const serverMessage = await response.text().catch(() => "")
        throw new Error(serverMessage || `Chat API failed (${response.status})`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        if (!chunk) continue

        setMessages((prev) => {
          const next = [...prev]
          const lastIndex = next.length - 1
          const last = next[lastIndex]
          if (last?.role === "assistant") {
            next[lastIndex] = { ...last, content: `${last.content}${chunk}` }
          }
          return next
        })
      }
    } catch (error) {
      const detail =
        error instanceof Error && error.message
          ? error.message
          : "Xin lỗi, mình chưa lấy được phản hồi từ Groq. Bạn thử lại nhé."

      setMessages((prev) => {
        const next = [...prev]
        const lastIndex = next.length - 1
        const last = next[lastIndex]
        if (last?.role === "assistant" && !last.content) {
          next[lastIndex] = {
            role: "assistant",
            content: `Xin lỗi, chatbot đang gặp lỗi: ${detail}`,
          }
        }
        return next
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[70]">
      <section
        className={`w-[calc(100vw-1.5rem)] max-w-[380px] h-[540px] max-h-[72vh] rounded-2xl border border-border bg-card shadow-2xl overflow-hidden transition-all duration-300 ease-out origin-bottom-right ${
          isOpen ? "opacity-100 translate-y-0 scale-100" : "pointer-events-none opacity-0 translate-y-4 scale-95"
        }`}
        aria-hidden={!isOpen}
      >
        <header className="h-14 border-b border-border px-4 flex items-center justify-between bg-card">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Trợ lý thuyết trình</p>
              <p className="text-xs text-muted-foreground">Qwen3-32b</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            aria-label="Đóng cửa sổ chat"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="h-[calc(100%-7.5rem)] overflow-y-auto p-4 bg-muted/20 space-y-3">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                message.role === "user"
                  ? "ml-auto rounded-br-sm bg-primary text-primary-foreground"
                  : "rounded-tl-sm bg-background border border-border text-foreground"
              }`}
            >
              {message.content
                ? renderMessageContent(message.content)
                : isLoading && index === messages.length - 1
                  ? "..."
                  : ""}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form onSubmit={handleSubmit} className="h-[3.5rem] border-t border-border px-3 flex items-center gap-2 bg-card">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Nhập câu hỏi..."
            className="h-10 flex-1 rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring/40"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-10 h-10 rounded-lg bg-primary/90 text-primary-foreground flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            aria-label="Gửi tin nhắn"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </section>

      {showTrigger && (
        <button
          onClick={() => setIsOpen(true)}
          className="absolute bottom-0 right-0 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer"
          aria-expanded={isOpen}
          aria-label="Mở chatbot"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
    </div>
  )
}
