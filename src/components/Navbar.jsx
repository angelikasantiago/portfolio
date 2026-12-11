import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'

const links = [
  ['Home', 'hero', 'house'], ['About', 'about', 'user'],
  ['Experience', 'experience', 'file-earmark-text'], ['Projects', 'projects', 'folder'],
  ['Contact', 'contact', 'envelope'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('hero')
  const [showTop, setShowTop] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const sections = links.map(([, id]) => [id, document.getElementById(id)])
    function onScroll() {
      const position = window.scrollY + 200
      const current = sections.find(([, section]) => section
        && position >= section.offsetTop
        && position <= section.offsetTop + section.offsetHeight)
      setActive(current?.[0] ?? null)
      setShowTop(window.scrollY > 100)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-active', open)
    return () => document.body.classList.remove('mobile-nav-active')
  }, [open])

  function closeMenu() {
    setOpen(false)
    toggle.current.focus()
  }

  return (
    <header id="header" onKeyDown={event => { if (open && event.key === 'Escape') closeMenu() }}>
      <button ref={toggle} aria-controls="navigation" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)} className="mobile-nav-toggle">
        <Icon name={open ? 'x' : 'list'} />
      </button>
      <nav id="navigation" aria-label="Main navigation" className="navbar nav-menu">
        <ul>
          {links.map(([label, id, icon]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}
                onClick={() => setOpen(false)} className={active === id ? 'active' : ''}>
                <Icon name={icon} /><span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {showTop && <a href="#hero" aria-label="Back to top" className="back-to-top active"><Icon name="arrow-up-short" /></a>}
    </header>
  )
}
