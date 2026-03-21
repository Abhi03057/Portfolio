'use client'
import { useEffect } from 'react'

export default function Background() {
  useEffect(() => {
    const canvas = document.getElementById('bg-canvas') as HTMLCanvasElement
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = Math.max(document.body.scrollHeight, window.innerHeight)
    }
    resize()
    window.addEventListener('resize', resize)

    const COLORS = ['rgba(255,106,0,', 'rgba(255,34,0,', 'rgba(255,179,71,']

    // Particles
    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      col: COLORS[Math.floor(Math.random() * COLORS.length)],
      a: Math.random() * 0.5 + 0.15,
    }))

    // Rising ember sparks
    const sparks = Array.from({ length: 28 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * canvas.height,
      vy: -(Math.random() * 0.6 + 0.2),
      vx: (Math.random() - 0.5) * 0.15,
      life: Math.random(),
      maxLife: Math.random() * 0.6 + 0.4,
      size: Math.random() * 2 + 1,
    }))

    function drawGrid() {
      const step = 80
      ctx.strokeStyle = 'rgba(255,106,0,0.04)'
      ctx.lineWidth = 0.5
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke()
      }
    }

    function drawOrbs() {
      const g1 = ctx.createRadialGradient(canvas.width * 0.82, canvas.height * 0.08, 0, canvas.width * 0.82, canvas.height * 0.08, 380)
      g1.addColorStop(0, 'rgba(255,80,0,0.10)'); g1.addColorStop(1, 'rgba(255,80,0,0)')
      ctx.fillStyle = g1; ctx.beginPath(); ctx.arc(canvas.width * 0.82, canvas.height * 0.08, 380, 0, Math.PI * 2); ctx.fill()

      const g2 = ctx.createRadialGradient(canvas.width * 0.12, canvas.height * 0.92, 0, canvas.width * 0.12, canvas.height * 0.92, 300)
      g2.addColorStop(0, 'rgba(220,30,0,0.09)'); g2.addColorStop(1, 'rgba(220,30,0,0)')
      ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(canvas.width * 0.12, canvas.height * 0.92, 300, 0, Math.PI * 2); ctx.fill()

      const g3 = ctx.createRadialGradient(canvas.width * 0.48, canvas.height * 0.45, 0, canvas.width * 0.48, canvas.height * 0.45, 240)
      g3.addColorStop(0, 'rgba(255,160,40,0.04)'); g3.addColorStop(1, 'rgba(255,160,40,0)')
      ctx.fillStyle = g3; ctx.beginPath(); ctx.arc(canvas.width * 0.48, canvas.height * 0.45, 240, 0, Math.PI * 2); ctx.fill()
    }

    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 120) {
            ctx.strokeStyle = `rgba(255,106,0,${0.06 * (1 - d / 120)})`
            ctx.lineWidth = 0.4
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke()
          }
        }
      }
    }

    let raf: number
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      drawGrid()
      drawOrbs()
      drawConnections()

      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.col + p.a + ')'; ctx.fill()
      }

      for (const s of sparks) {
        s.y += s.vy; s.x += s.vx; s.life += 0.004
        if (s.life > s.maxLife) {
          s.life = 0
          s.y = canvas.height * 0.7 + Math.random() * canvas.height * 0.3
          s.x = Math.random() * canvas.width
        }
        const alpha = Math.sin((s.life / s.maxLife) * Math.PI) * 0.55
        ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,${140 + Math.floor(Math.random() * 60)},20,${alpha})`; ctx.fill()
      }

      raf = requestAnimationFrame(animate)
    }
    animate()

    setTimeout(() => { canvas.height = document.body.scrollHeight || window.innerHeight }, 800)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas id="bg-canvas" />
}
