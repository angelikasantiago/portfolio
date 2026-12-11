import { useEffect, useState } from 'react'
import SocialLinks from './SocialLinks'
import { images } from '../data/siteData'
import useScrollReveal from '../hooks/useScrollReveal'

const roles = ['Developer', 'Designer', 'Freelancer']

export default function Hero() {
  const [word, setWord] = useState('')
  const reveal = useScrollReveal('zoom-in', 100)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer
    let index = 0
    let length = 0
    let removing = false

    function tick() {
      length += removing ? -1 : 1
      setWord(roles[index].slice(0, length))
      let delay = removing ? 45 : 90
      if (length === 0) {
        index = (index + 1) % roles.length
        removing = false
      } else if (length === roles[index].length) {
        removing = true
        delay = 1800
      }
      timer = setTimeout(tick, delay)
    }

    function start() {
      clearTimeout(timer)
      if (motion.matches) {
        setWord(roles[0])
      } else {
        index = 0
        length = 0
        removing = false
        setWord('')
        timer = setTimeout(tick, 100)
      }
    }
    start()
    motion.addEventListener('change', start)
    return () => { clearTimeout(timer); motion.removeEventListener('change', start) }
  }, [])

  return (
    <section id="hero" className="relative flex h-screen items-center text-center">
      <picture className="hero-background" aria-hidden="true">
        <source type="image/avif" srcSet={images.hero.avif} sizes="100vw" />
        <source type="image/webp" srcSet={images.hero.webp} sizes="100vw" />
        <img src={images.hero.fallback} alt="" width="1600" height="1200" fetchPriority="high" />
      </picture>
      <div className="absolute inset-0 bg-white/60" />
      <div {...reveal} className={`hero-content wrap relative ${reveal.className}`}>
        <h1 className="text-[32px] leading-9 font-bold text-slate desktop:text-[64px] desktop:leading-[56px]">Angelika Santiago</h1>
        <p className="mt-2.5 font-role text-xl leading-6 text-slate desktop:mt-[15px] desktop:text-[26px]">
          <span className="sr-only">Developer, designer and freelancer</span>
          <span aria-hidden="true">I'm <span className="typed tracking-wide text-wine">{word}</span><span className="typed-cursor">|</span></span>
        </p>
        <div className="mt-[30px]"><SocialLinks /></div>
      </div>
    </section>
  )
}
