import { useEffect, useRef, useState } from 'react'

export default function useScrollReveal(effect = 'fade-up', delay = 0) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.unobserve(element)
      }
    }, { threshold: 0.1 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return {
    ref,
    'data-aos': effect,
    'data-aos-delay': delay,
    className: `scroll-reveal${visible ? ' is-visible' : ''}`,
    style: { transitionDelay: `${delay}ms` },
  }
}
