"use client"

import { useScrollAnimation, useTextReveal } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

interface AnimatedTextProps {
  children: string
  className?: string
  variant?: "swash" | "typewriter" | "wave" | "scatter" | "grow"
  delay?: number
}

export function AnimatedText({ 
  children, 
  className, 
  variant = "swash",
  delay = 0 
}: AnimatedTextProps) {
  const { ref, isRevealed } = useTextReveal()
  const letters = children.split("")

  return (
    <div ref={ref} className={cn("inline-flex flex-wrap", className)}>
      {letters.map((letter, index) => (
        <span
          key={index}
          className={cn(
            "inline-block transition-all duration-700",
            letter === " " && "w-2",
            variant === "swash" && [
              "opacity-0 blur-sm translate-y-8 scale-50 rotate-12",
              isRevealed && "opacity-100 blur-0 translate-y-0 scale-100 rotate-0"
            ],
            variant === "typewriter" && [
              "opacity-0 translate-x-4",
              isRevealed && "opacity-100 translate-x-0"
            ],
            variant === "wave" && [
              "opacity-0 translate-y-4",
              isRevealed && "opacity-100 translate-y-0"
            ],
            variant === "scatter" && [
              "opacity-0 scale-0",
              isRevealed && "opacity-100 scale-100"
            ],
            variant === "grow" && [
              "opacity-0 scale-0 blur-md",
              isRevealed && "opacity-100 scale-100 blur-0"
            ]
          )}
          style={{
            transitionDelay: `${delay + index * 40}ms`
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </span>
      ))}
    </div>
  )
}

interface AnimatedHeadingProps {
  children: string
  className?: string
  as?: "h1" | "h2" | "h3" | "h4"
}

export function AnimatedHeading({ 
  children, 
  className, 
  as: Component = "h2" 
}: AnimatedHeadingProps) {
  const { ref, isVisible, scrollProgress } = useScrollAnimation({ threshold: 0.2 })
  const words = children.split(" ")

  return (
    <Component 
      ref={ref as React.RefObject<HTMLHeadingElement>} 
      className={cn("overflow-hidden", className)}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block overflow-hidden mr-2">
          <span
            className={cn(
              "inline-block transition-all duration-700 ease-out",
              isVisible 
                ? "translate-y-0 opacity-100 rotate-0" 
                : "translate-y-full opacity-0 rotate-3"
            )}
            style={{
              transitionDelay: `${wordIndex * 100}ms`
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Component>
  )
}

export function FloatingLetters({ 
  children, 
  className 
}: { 
  children: string
  className?: string 
}) {
  const { ref, scrollProgress } = useScrollAnimation({ triggerOnce: false })
  const letters = children.split("")

  return (
    <div ref={ref} className={cn("inline-flex", className)}>
      {letters.map((letter, index) => {
        const offset = Math.sin((scrollProgress * Math.PI * 2) + (index * 0.5)) * 10
        return (
          <span
            key={index}
            className="inline-block transition-transform duration-100"
            style={{
              transform: `translateY(${offset}px)`,
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        )
      })}
    </div>
  )
}
