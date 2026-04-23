"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Sparkles, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

const suggestedQuestions = [
  "Where is the nearest ProFeeds distributor?",
  "What are optimal tobacco planting times?",
  "Current cattle feed prices?",
  "Best irrigation systems for maize?",
]

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Mhoroi! I'm Munda-AI, your Zimbabwean farming expert. How can I assist you today with your agricultural needs?",
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, string> = {
        profeeds: "ProFeeds has distributors in Harare (Msasa Industrial), Bulawayo (Belmont), and Masvingo. The Harare branch is at 14 Coventry Road, open Mon-Sat 7am-5pm. They stock poultry, cattle, and pig feeds.",
        tobacco: "For Kutsaga seed varieties, optimal transplanting in Zimbabwe is mid-October to mid-November. Ensure soil temperature is above 18°C. Current auction floor prices are averaging $4.20/kg for premium grade.",
        cattle: "Current cattle feed prices: Dairy meal $45/50kg, Beef finisher $38/50kg, Calf starter $52/50kg. ProFeeds and National Foods are the main suppliers. Consider bulk orders for 10% discount.",
        irrigation: "For maize in Zimbabwe, center pivot systems offer best efficiency (85-95%). Local suppliers include Agritex Solutions and ZimIrrigation. A 50ha system costs approximately $45,000-$60,000 installed.",
      }

      let response = "Thank you for your question! For specific pricing, locations, or current market trends, I recommend checking our Directory section or contacting the relevant suppliers directly. Is there anything else I can help you with?"

      const lowerInput = input.toLowerCase()
      if (lowerInput.includes("profeed") || lowerInput.includes("distributor")) {
        response = responses.profeeds
      } else if (lowerInput.includes("tobacco") || lowerInput.includes("plant")) {
        response = responses.tobacco
      } else if (lowerInput.includes("cattle") || lowerInput.includes("feed") || lowerInput.includes("price")) {
        response = responses.cattle
      } else if (lowerInput.includes("irrigation") || lowerInput.includes("maize")) {
        response = responses.irrigation
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleSuggestion = (question: string) => {
    setInput(question)
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-500 group",
          isOpen
            ? "bg-foreground text-background rotate-0"
            : "bg-primary text-primary-foreground animate-pulse hover:scale-110"
        )}
        style={{
          boxShadow: isOpen ? "0 8px 32px rgba(0,0,0,0.2)" : "0 0 30px rgba(53, 94, 59, 0.4), 0 0 60px rgba(53, 94, 59, 0.2)",
        }}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <div className="relative">
            <Leaf className="h-6 w-6" />
            <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-secondary animate-ping" />
          </div>
        )}
      </button>

      {/* Chat Panel */}
      <div
        className={cn(
          "fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] bg-background rounded-2xl shadow-2xl border border-border overflow-hidden transition-all duration-500",
          isOpen
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-8 scale-95 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="bg-primary p-4 text-primary-foreground">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-full">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg">Munda-AI</h3>
              <p className="text-xs text-primary-foreground/80">Agri-Ad Expert Assistant</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-4 bg-muted/30">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-card text-card-foreground border border-border rounded-bl-sm shadow-sm"
                )}
              >
                {message.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-card text-card-foreground border border-border px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 2 && (
          <div className="px-4 py-2 border-t border-border bg-card/50">
            <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
            <div className="flex flex-wrap gap-1.5">
              {suggestedQuestions.slice(0, 2).map((q) => (
                <button
                  key={q}
                  onClick={() => handleSuggestion(q)}
                  className="text-xs px-2.5 py-1 bg-muted rounded-full text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-border bg-card">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about farming..."
              className="flex-1 rounded-full bg-muted border-0 focus-visible:ring-2 focus-visible:ring-primary"
            />
            <Button
              type="submit"
              size="icon"
              className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shrink-0"
              disabled={!input.trim() || isTyping}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </>
  )
}
