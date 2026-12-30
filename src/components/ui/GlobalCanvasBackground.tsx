import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useTheme } from '../../utils/themeContext'

gsap.registerPlugin(ScrollTrigger)

interface Mote {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  baseAlpha: number
  alpha: number
  pulseSpeed: number
  pulsePhase: number
}

/**
 * GlobalCanvasBackground:
 * Ultra-Clean High-End Luxury Studio Background
 * 
 * 🌑 Dark Mode — "Midnight Velvet & Haute Horlogerie":
 * - Pure, seamless obsidian void (#08060F) with ZERO harsh vertical seams or cluttered constellation lines.
 * - Soft royal amethyst & sapphire indigo luminous ambient aura pools.
 * - Sparse, ethereal floating micro-stardust motes with gentle twinkle.
 * - Smooth liquid specular cursor spotlight.
 * 
 * ☀️ Light Mode — "Architectural Marble & Silk Gallery":
 * - Warm Italian alabaster marble canvas (#FCFBFF).
 * - Precision architectural drafting grid with '+' coordinate registration crosshairs.
 * - Daylight sunlight caustics and interactive surveyor cursor guide axes.
 */
export function GlobalCanvasBackground() {
  const { themeMode } = useTheme()
  const isDark = themeMode === 'dark'

  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const auroraRef = useRef<HTMLDivElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)

  // Cursor coordinate tracking
  const mouseRef = useRef({ x: -9999, y: -9999, targetX: -9999, targetY: -9999, isHovering: false })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX
      mouseRef.current.targetY = e.clientY
      mouseRef.current.isHovering = true
    }

    const handleMouseLeave = () => {
      mouseRef.current.isHovering = false
      mouseRef.current.targetX = -9999
      mouseRef.current.targetY = -9999
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  // Interactive HTML5 Canvas Dual-Mode Animation Loop with Silky Smooth Theme Crossfade
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    // Offscreen caches for static grids & crosshairs so they are NEVER redrawn per-frame
    const darkGridCanvas = document.createElement('canvas')
    const lightGridCanvas = document.createElement('canvas')

    const rebuildStaticGrids = () => {
      darkGridCanvas.width = width * dpr
      darkGridCanvas.height = height * dpr
      const dctx = darkGridCanvas.getContext('2d')
      if (dctx) {
        dctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        dctx.clearRect(0, 0, width, height)
        dctx.strokeStyle = 'rgba(167, 139, 250, 0.14)'
        dctx.lineWidth = 0.8
        const crossSize = 3.5
        const majorStep = 160
        dctx.beginPath()
        for (let x = majorStep; x < width; x += majorStep) {
          for (let y = majorStep; y < height; y += majorStep) {
            dctx.moveTo(x - crossSize, y)
            dctx.lineTo(x + crossSize, y)
            dctx.moveTo(x, y - crossSize)
            dctx.lineTo(x, y + crossSize)
          }
        }
        dctx.stroke()
      }

      lightGridCanvas.width = width * dpr
      lightGridCanvas.height = height * dpr
      const lctx = lightGridCanvas.getContext('2d')
      if (lctx) {
        lctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        lctx.clearRect(0, 0, width, height)
        const minorStep = 32
        const majorStep = 160

        lctx.strokeStyle = 'rgba(18, 15, 29, 0.025)'
        lctx.lineWidth = 0.75
        lctx.beginPath()
        for (let x = 0; x < width; x += minorStep) {
          lctx.moveTo(x, 0)
          lctx.lineTo(x, height)
        }
        for (let y = 0; y < height; y += minorStep) {
          lctx.moveTo(0, y)
          lctx.lineTo(width, y)
        }
        lctx.stroke()

        lctx.strokeStyle = 'rgba(18, 15, 29, 0.045)'
        lctx.lineWidth = 1.0
        lctx.beginPath()
        for (let x = 0; x < width; x += majorStep) {
          lctx.moveTo(x, 0)
          lctx.lineTo(x, height)
        }
        for (let y = 0; y < height; y += majorStep) {
          lctx.moveTo(0, y)
          lctx.lineTo(width, y)
        }
        lctx.stroke()

        lctx.strokeStyle = 'rgba(109, 40, 217, 0.18)'
        lctx.lineWidth = 1.0
        const crossSize = 4
        lctx.beginPath()
        for (let x = majorStep; x < width; x += majorStep) {
          for (let y = majorStep; y < height; y += majorStep) {
            lctx.moveTo(x - crossSize, y)
            lctx.lineTo(x + crossSize, y)
            lctx.moveTo(x, y - crossSize)
            lctx.lineTo(x, y + crossSize)
          }
        }
        lctx.stroke()
      }
    }

    const resize = () => {
      if (!canvas) return
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      rebuildStaticGrids()
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    // Sparse luxury micro-motes for Dark Mode (clean, quiet elegance)
    const MOTE_COUNT = 28
    const motes: Mote[] = []
    for (let i = 0; i < MOTE_COUNT; i++) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.15 - Math.random() * 0.25,
        size: 0.8 + Math.random() * 1.5,
        baseAlpha: 0.15 + Math.random() * 0.35,
        alpha: 0.3,
        pulseSpeed: 0.01 + Math.random() * 0.02,
        pulsePhase: Math.random() * Math.PI * 2,
      })
    }

    let time = 0
    let animId: number | null = null
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      ctx.drawImage(isDark ? darkGridCanvas : lightGridCanvas, 0, 0, width, height)
      return () => {
        window.removeEventListener('resize', resize)
      }
    }

    // Smooth theme blend factor: 1 = dark, 0 = light
    let currentThemeBlend = isDark ? 1 : 0
    let currentSpotlightX = window.innerWidth / 2
    let currentSpotlightY = window.innerHeight / 2

    const render = () => {
      if (document.hidden) {
        animId = null
        return
      }

      time += 0.015

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.1
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.1

      // Smooth theme transition crossfade
      const targetThemeBlend = isDark ? 1 : 0
      currentThemeBlend += (targetThemeBlend - currentThemeBlend) * 0.08

      // Update spotlight position
      currentSpotlightX += (mouseRef.current.targetX - currentSpotlightX) * 0.08
      currentSpotlightY += (mouseRef.current.targetY - currentSpotlightY) * 0.08
      if (spotlightRef.current && mouseRef.current.isHovering) {
        spotlightRef.current.style.transform = `translate3d(${currentSpotlightX.toFixed(1)}px, ${currentSpotlightY.toFixed(1)}px, 0)`
      }

      ctx.clearRect(0, 0, width, height)

      const mouseX = mouseRef.current.x
      const mouseY = mouseRef.current.y
      const hasMouse = mouseRef.current.isHovering && mouseX > 0

      // ── 🌑 DARK MODE LAYER (ALPHA CROSSFADE) ──
      if (currentThemeBlend > 0.01) {
        ctx.save()
        ctx.globalAlpha = currentThemeBlend

        // Blit cached static crosshairs in one GPU draw call
        ctx.drawImage(darkGridCanvas, 0, 0, width, height)

        for (let i = 0; i < motes.length; i++) {
          const m = motes[i]
          m.pulsePhase += m.pulseSpeed
          m.alpha = m.baseAlpha + Math.sin(m.pulsePhase) * 0.15

          if (hasMouse) {
            const dx = m.x - mouseX
            const dy = m.y - mouseY
            const distSq = dx * dx + dy * dy
            if (distSq < 10000 && distSq > 0) {
              const dist = Math.sqrt(distSq)
              const force = (1 - dist / 100) * 1.2
              m.x += (dx / dist) * force
              m.y += (dy / dist) * force
            }
          }

          m.x += m.vx
          m.y += m.vy

          if (m.y < -10) m.y = height + 10
          if (m.x < -10) m.x = width + 10
          if (m.x > width + 10) m.x = -10

          ctx.beginPath()
          ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(235, 230, 250, ${Math.max(0.05, Math.min(0.7, m.alpha))})`
          ctx.fill()
        }

        // Dynamic Purple Luminous Silk Waves (Dark Mode) — compute path once, stroke twice
        for (let w = 0; w < 3; w++) {
          ctx.beginPath()
          const waveOffset = w * 1.8 + time * 0.45
          const waveYBase = height * 0.25 + w * (height * 0.28)

          ctx.moveTo(0, waveYBase)
          for (let x = 0; x <= width; x += 48) {
            const waveY =
              waveYBase +
              Math.sin(x * 0.0024 + waveOffset) * 55 +
              Math.cos(x * 0.0042 - waveOffset * 0.6) * 35
            ctx.lineTo(x, waveY)
          }

          ctx.strokeStyle = `rgba(168, 85, 247, ${0.12 - w * 0.025})`
          ctx.lineWidth = 44 + w * 14
          ctx.stroke()

          ctx.strokeStyle = `rgba(192, 132, 252, ${0.18 - w * 0.04})`
          ctx.lineWidth = 4 + w * 2
          ctx.stroke()
        }

        // Surveyor Coordinate Readout on Cursor (Dark Mode)
        if (hasMouse && mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
          ctx.font = '9px "JetBrains Mono", monospace'
          ctx.fillStyle = 'rgba(167, 139, 250, 0.45)'
          ctx.fillText(`X:${Math.round(mouseX)} Y:${Math.round(mouseY)}`, mouseX + 12, mouseY - 12)
        }

        ctx.restore()
      }

      // ── ☀️ LIGHT MODE LAYER (ALPHA CROSSFADE) ──
      const lightAlpha = 1 - currentThemeBlend
      if (lightAlpha > 0.01) {
        ctx.save()
        ctx.globalAlpha = lightAlpha

        // Blit cached static grid + crosshairs in one GPU draw call
        ctx.drawImage(lightGridCanvas, 0, 0, width, height)

        // Purple Silk Caustic Ribbon Waves (Light Mode) — compute path once, stroke twice
        for (let w = 0; w < 3; w++) {
          ctx.beginPath()
          const waveOffset = w * 2.0 + time * 0.4
          const waveYBase = height * 0.22 + w * (height * 0.30)

          ctx.moveTo(0, waveYBase)
          for (let x = 0; x <= width; x += 48) {
            const waveY =
              waveYBase +
              Math.sin(x * 0.0026 + waveOffset) * 50 +
              Math.cos(x * 0.0045 - waveOffset * 0.5) * 30
            ctx.lineTo(x, waveY)
          }

          ctx.strokeStyle = `rgba(139, 92, 246, ${0.085 - w * 0.018})`
          ctx.lineWidth = 40 + w * 12
          ctx.stroke()

          ctx.strokeStyle = `rgba(109, 40, 217, ${0.12 - w * 0.03})`
          ctx.lineWidth = 3.5 + w * 1.5
          ctx.stroke()
        }

        // Interactive Surveyor Crosshair on Cursor
        if (mouseRef.current.isHovering && mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
          ctx.strokeStyle = 'rgba(109, 40, 217, 0.12)'
          ctx.lineWidth = 0.8
          ctx.setLineDash([4, 6])
          ctx.beginPath()
          ctx.moveTo(mouseX, 0)
          ctx.lineTo(mouseX, height)
          ctx.moveTo(0, mouseY)
          ctx.lineTo(width, mouseY)
          ctx.stroke()
          ctx.setLineDash([])

          ctx.font = '9px "JetBrains Mono", monospace'
          ctx.fillStyle = 'rgba(18, 15, 29, 0.45)'
          ctx.fillText(`X:${Math.round(mouseX)} Y:${Math.round(mouseY)}`, mouseX + 10, mouseY - 10)
        }

        ctx.restore()
      }

      animId = requestAnimationFrame(render)
    }

    const handleVisibility = () => {
      if (!document.hidden && animId === null) {
        animId = requestAnimationFrame(render)
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    animId = requestAnimationFrame(render)

    return () => {
      if (animId !== null) cancelAnimationFrame(animId)
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('resize', resize)
    }
  }, [isDark])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* ── Layer 1: Base Seamless Void Canvas ── */}
      <div className="absolute inset-0 bg-[var(--bg-base)] transition-colors duration-500" />

      {/* ── Layer 2: Vibrant Ambient Aurora Focus Pools ── */}
      <div
        ref={auroraRef}
        className="absolute -inset-x-12 -top-24 h-[160vh] w-[calc(100%+96px)] pointer-events-none will-change-transform opacity-90 dark:opacity-85 transition-opacity duration-500"
      >
        {isDark ? (
          /* Dark Mode: Luxury Midnight Velvet & Royal Amethyst Ambient Pools (zero filter:blur overhead) */
          <div className="relative w-full h-full">
            {/* Top-center royal amethyst aura */}
            <div
              className="absolute top-[2%] left-[12%] w-[85vw] max-w-[1160px] h-[740px] rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse 52% 48% at 50% 50%, rgba(139, 92, 246, 0.24) 0%, rgba(79, 70, 229, 0.12) 38%, rgba(79, 70, 229, 0.03) 62%, transparent 78%)',
              }}
            />

            {/* Mid-right deep sapphire plum pool */}
            <div
              className="absolute top-[28%] right-[0%] w-[75vw] max-w-[980px] h-[760px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(167, 139, 250, 0.15) 0%, rgba(109, 40, 217, 0.08) 38%, rgba(109, 40, 217, 0.02) 60%, transparent 78%)',
              }}
            />

            {/* Lower-left midnight indigo anchor glow */}
            <div
              className="absolute top-[55%] -left-[12%] w-[80vw] max-w-[1040px] h-[820px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(67, 56, 202, 0.20) 0%, rgba(139, 92, 246, 0.08) 38%, rgba(139, 92, 246, 0.02) 60%, transparent 78%)',
              }}
            />
          </div>
        ) : (
          /* Light Mode: Luminous Alabaster Marble & Silk Gallery Ambient Aura (zero filter:blur overhead) */
          <div className="relative w-full h-full">
            {/* Top delicate lilac pearl focus */}
            <div
              className="absolute top-[4%] left-[14%] w-[80vw] max-w-[1040px] h-[680px] rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse 52% 48% at 50% 50%, rgba(139, 92, 246, 0.09) 0%, rgba(196, 181, 253, 0.045) 40%, transparent 76%)',
              }}
            />
            {/* Mid warm alabaster violet warmth */}
            <div
              className="absolute top-[36%] right-[4%] w-[70vw] max-w-[880px] h-[620px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(109, 40, 217, 0.07) 0%, rgba(79, 70, 229, 0.03) 42%, transparent 76%)',
              }}
            />
          </div>
        )}
      </div>

      {/* ── Layer 3: Precision Architectural 32px Dot-Matrix Grid ── */}
      <div
        className="absolute inset-0 opacity-[0.18] dark:opacity-[0.16] pointer-events-none transition-opacity duration-300"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(240, 235, 255, 0.35) 1.2px, transparent 1.2px)'
            : 'radial-gradient(rgba(18, 15, 29, 0.18) 1.2px, transparent 1.2px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black 40%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black 40%, transparent 90%)',
        }}
      />

      {/* ── Layer 4: Interactive HTML5 Canvas (Clean Micro-Motes in Dark / Grid & Caustics in Light) ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-10 w-full h-full"
      />

      {/* ── Layer 5: Interactive Liquid Cursor Specular Spotlight (zero filter:blur overhead) ── */}
      <div
        ref={spotlightRef}
        className="absolute -top-[280px] -left-[280px] w-[560px] h-[560px] rounded-full pointer-events-none opacity-55 dark:opacity-45 transition-opacity duration-500 z-15"
        style={{
          background: isDark
            ? 'radial-gradient(circle at center, rgba(139, 92, 246, 0.18) 0%, rgba(79, 70, 229, 0.07) 36%, rgba(79, 70, 229, 0.015) 58%, transparent 74%)'
            : 'radial-gradient(circle at center, rgba(109, 40, 217, 0.07) 0%, rgba(196, 181, 253, 0.03) 40%, transparent 72%)',
          willChange: 'transform',
        }}
      />

      {/* ── Layer 6: Ambient Edge Atmospheric Vignette ── */}
      <div
        className="absolute inset-0 pointer-events-none z-20"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 92% 88% at 50% 50%, transparent 58%, rgba(8, 6, 15, 0.8) 100%)'
            : 'radial-gradient(ellipse 92% 88% at 50% 50%, transparent 68%, rgba(252, 251, 255, 0.6) 100%)',
        }}
      />
    </div>
  )
}

export default GlobalCanvasBackground
