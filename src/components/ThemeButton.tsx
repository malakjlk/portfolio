import { useState } from 'react'

export default function ThemeButton() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const theme = dark ? 'light' : 'dark'
    const box = e.currentTarget.getBoundingClientRect()
    const apply = () => { document.documentElement.dataset.theme = theme }

    // The new theme opens as a circle from the button.
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const x = box.x + box.width / 2
      const y = box.y + box.height / 2
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
      document.startViewTransition(apply).ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(.3,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
        )
      }).catch(() => {})
    } else apply()

    try { localStorage.setItem('mode', theme) } catch { /* storage unavailable */ }
    setDark(!dark)
  }

  return (
    <button className="theme" onClick={toggle} aria-label={dark ? 'Switch to day mode' : 'Switch to night mode'} title={dark ? 'Day mode' : 'Night mode'}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark
          ? <><circle cx="10" cy="10" r="3.6" /><path d="M10 1.500V3.500M10 16.500V18.500M1.500 10H3.500M16.500 10H18.500M4 4L5.400 5.400M14.600 14.600L16 16M16 4L14.600 5.400M5.400 14.600L4 16" /></>
          : <path d="M17 11.800A7.300 7.300 0 0 1 8.200 3A7.300 7.300 0 1 0 17 11.800Z" />}
      </svg>
    </button>
  )
}
