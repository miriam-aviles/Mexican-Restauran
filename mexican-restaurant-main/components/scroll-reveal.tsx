"use client"

import { useEffect, useRef, type ReactNode } from "react"

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function ScrollReveal({ children, className = "", delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("active")
            }, delay)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [delay])

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  )
}

interface StaggeredRevealProps {
  children: ReactNode[]
  className?: string
  baseDelay?: number
  staggerDelay?: number
}

export function StaggeredReveal({ children, className = "", baseDelay = 0, staggerDelay = 100 }: StaggeredRevealProps) {
  return (
    <>
      {children.map((child, index) => (
        <ScrollReveal key={index} className={`staggered-item ${className}`} delay={baseDelay + index * staggerDelay}>
          {child}
        </ScrollReveal>
      ))}
    </>
  )
}
