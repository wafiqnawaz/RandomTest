import React, { useEffect, useRef } from 'react'
import './TargetCursor.css'

export interface TargetCursorProps {
  targets?: string
  idleSize?: number
  padding?: number
  cornerSize?: number
  borderWidth?: number
  centerDotSize?: number
  lerpFactor?: number
  disabled?: boolean
}

export function TargetCursor({
  targets = 'button, a, input, select, textarea, [role="button"], [role="tab"], [role="link"], [data-cursor-target], .cursor-target, [data-cursor-snap], .card-tactile, .drafting-card, .glass-panel, [data-card], .interactive-card, .interactive-panel, [data-interactive], .cursor-pointer, summary, label[for]',
  idleSize = 28,
  padding = 6,
  lerpFactor = 0.22,
  disabled = false,
}: TargetCursorProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const centerRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)

  const mousePos = useRef({ x: -100, y: -100 })
  const cursorPos = useRef({ x: -100, y: -100 })
  const boxDim = useRef({ w: idleSize, h: idleSize })
  const targetDim = useRef({ w: idleSize, h: idleSize })
  const activeTargetRef = useRef<HTMLElement | null>(null)
  const cachedRectRef = useRef<DOMRect | null>(null)
  const rectDirtyRef = useRef(true)
  const isVisibleRef = useRef(false)
  const animationFrameRef = useRef<number | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || prefersReduced || disabled) return

    let running = false

    const ensureLoop = () => {
      if (running) return
      running = true
      animationFrameRef.current = requestAnimationFrame(update)
    }

    const handleScrollOrResize = () => {
      rectDirtyRef.current = true
      if (isVisibleRef.current && activeTargetRef.current) {
        ensureLoop()
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX
      mousePos.current.y = e.clientY

      if (!isVisibleRef.current) {
        isVisibleRef.current = true
        cursorPos.current.x = e.clientX
        cursorPos.current.y = e.clientY
        wrapperRef.current?.classList.remove('hidden')
      }

      const rawTarget = e.target as HTMLElement | null
      const matched = rawTarget ? (rawTarget.closest(targets) as HTMLElement | null) : null

      if (matched !== activeTargetRef.current) {
        if (matched && document.body.contains(matched)) {
          const rect = matched.getBoundingClientRect()
          if (rect.width > 12 && rect.height > 12 && rect.width <= 1400 && rect.height <= 1000) {
            activeTargetRef.current = matched
            cachedRectRef.current = rect
            rectDirtyRef.current = false
            boxRef.current?.classList.add('locked')
          } else {
            activeTargetRef.current = null
            cachedRectRef.current = null
            boxRef.current?.classList.remove('locked')
          }
        } else {
          activeTargetRef.current = null
          cachedRectRef.current = null
          boxRef.current?.classList.remove('locked')
        }
      }

      ensureLoop()
    }

    const handleMouseLeave = () => {
      isVisibleRef.current = false
      activeTargetRef.current = null
      cachedRectRef.current = null
      wrapperRef.current?.classList.add('hidden')
      boxRef.current?.classList.remove('locked')
    }

    const handleMouseDown = () => centerRef.current?.classList.add('active')
    const handleMouseUp = () => centerRef.current?.classList.remove('active')

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('scroll', handleScrollOrResize, { passive: true })
    window.addEventListener('resize', handleScrollOrResize, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('mousedown', handleMouseDown, { passive: true })
    window.addEventListener('mouseup', handleMouseUp, { passive: true })

    const update = () => {
      const targetEl = activeTargetRef.current
      let targetX = mousePos.current.x
      let targetY = mousePos.current.y

      if (targetEl && document.body.contains(targetEl)) {
        if (rectDirtyRef.current || !cachedRectRef.current) {
          cachedRectRef.current = targetEl.getBoundingClientRect()
          rectDirtyRef.current = false
        }
        const rect = cachedRectRef.current
        targetX = rect.left + rect.width / 2
        targetY = rect.top + rect.height / 2
        targetDim.current.w = rect.width + padding * 2
        targetDim.current.h = rect.height + padding * 2
      } else {
        if (targetEl) {
          activeTargetRef.current = null
          cachedRectRef.current = null
          boxRef.current?.classList.remove('locked')
        }
        targetDim.current.w = idleSize
        targetDim.current.h = idleSize
      }

      const dx = targetX - cursorPos.current.x
      const dy = targetY - cursorPos.current.y
      const dw = targetDim.current.w - boxDim.current.w
      const dh = targetDim.current.h - boxDim.current.h

      cursorPos.current.x += dx * lerpFactor
      cursorPos.current.y += dy * lerpFactor
      boxDim.current.w += dw * lerpFactor
      boxDim.current.h += dh * lerpFactor

      if (centerRef.current) {
        centerRef.current.style.transform = `translate3d(${mousePos.current.x - 3}px, ${mousePos.current.y - 3}px, 0)`
      }

      if (boxRef.current) {
        const w = boxDim.current.w
        const h = boxDim.current.h
        const x = cursorPos.current.x - w / 2
        const y = cursorPos.current.y - h / 2
        boxRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
        boxRef.current.style.width = `${w.toFixed(1)}px`
        boxRef.current.style.height = `${h.toFixed(1)}px`
      }

      // Stop spinning when settled to save CPU/battery
      const settled =
        Math.abs(dx) < 0.15 &&
        Math.abs(dy) < 0.15 &&
        Math.abs(dw) < 0.25 &&
        Math.abs(dh) < 0.25

      if (settled && !rectDirtyRef.current) {
        running = false
        animationFrameRef.current = null
        return
      }

      animationFrameRef.current = requestAnimationFrame(update)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScrollOrResize)
      window.removeEventListener('resize', handleScrollOrResize)
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [targets, idleSize, padding, lerpFactor, disabled])

  if (disabled) return null

  return (
    <div
      ref={wrapperRef}
      className="target-cursor-wrapper hidden"
      aria-hidden="true"
    >
      <div ref={centerRef} className="target-cursor-center" />
      <div ref={boxRef} className="target-cursor-box">
        <div className="target-cursor-corner tl" />
        <div className="target-cursor-corner tr" />
        <div className="target-cursor-corner br" />
        <div className="target-cursor-corner bl" />
      </div>
    </div>
  )
}

export default TargetCursor
