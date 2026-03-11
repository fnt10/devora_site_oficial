"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import clsx from "clsx"

type ScrollRevealVariant = "up" | "left" | "right"

type ScrollRevealProps = {
  children: React.ReactNode
  className?: string
  variant?: ScrollRevealVariant
  delay?: number
  once?: boolean
}

export function ScrollReveal({
  children,
  className,
  variant = "up",
  delay = 0,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (once) {
            observer.unobserve(entry.target)
          }
        } else if (!once) {
          setIsVisible(false)
        }
      },
      {
        threshold: 0.2,
      },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [once])

  return (
    <div
      ref={ref}
      className={clsx(
        "scroll-reveal",
        variant === "left" && "scroll-reveal-left",
        variant === "right" && "scroll-reveal-right",
        isVisible && "scroll-reveal-visible",
        className,
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

