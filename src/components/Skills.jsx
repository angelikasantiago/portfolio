import { useEffect, useState } from 'react'
import { skills } from '../data/siteData'
import Icon from './Icon'
import useScrollReveal from '../hooks/useScrollReveal'

const icons = ['laptop', 'bag-check', 'check2-square', 'brush', 'headset']

function getSlidesPerView() {
  if (window.matchMedia('(min-width: 75rem)').matches) return 4
  if (window.matchMedia('(min-width: 48rem)').matches) return 2
  return 1
}

export default function Skills() {
  const [first, setFirst] = useState(0)
  const [slidesPerView, setSlidesPerView] = useState(getSlidesPerView)
  const [transitionEnabled, setTransitionEnabled] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [paused, setPaused] = useState(false)
  const playing = !reducedMotion && !paused
  const reveal = useScrollReveal('fade-up', 100)

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setFirst(index => (index + 1) % (skills.length + 1)), 5000)
    return () => clearInterval(timer)
  }, [playing])

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = () => setReducedMotion(motionPreference.matches)
    motionPreference.addEventListener('change', onMotionChange)
    return () => motionPreference.removeEventListener('change', onMotionChange)
  }, [])

  useEffect(() => {
    function onResize() {
      setSlidesPerView(getSlidesPerView())
    }

    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  function finishTransition(event) {
    if (event.target !== event.currentTarget || first !== skills.length) return
    setTransitionEnabled(false)
    setFirst(0)
    requestAnimationFrame(() => setTransitionEnabled(true))
  }

  return (
    <section id="services" aria-label="Services" className="wrap pb-20">
      <div {...reveal} className={`services-viewport ${reveal.className}`}>
        <div
          className={`services-track${transitionEnabled ? '' : ' transition-none'}`}
          style={{ transform: `translateX(calc(-${first * 100 / slidesPerView}% - ${first * 20 / slidesPerView}px))` }}
          onTransitionEnd={finishTransition}
        >
          {Array.from({ length: skills.length + 4 }, (_, offset) => {
            const index = offset % skills.length
            const [name, description] = skills[index]
            return (
              <article key={offset} aria-hidden={offset < first || offset >= first + slidesPerView} className="services-slide">
                <div className="text-[44px] leading-[44px] text-wine"><Icon name={icons[index]} /></div>
                <h3 className="my-2.5 font-sans text-[13px] font-medium tracking-[0.1em] uppercase">{name}</h3>
                <p className="text-[13px] leading-[22px]">{description}</p>
              </article>
            )
          })}
        </div>
      </div>
      <div className="services-pagination mt-[30px] flex items-center justify-center">
        {skills.map(([name], index) => (
          <button key={name} aria-label={`Show ${name}`} aria-pressed={index === first % skills.length} className="grid size-6 place-items-center" onClick={() => setFirst(index)}>
            <span className={`size-3 rounded-full border border-wine ${index === first % skills.length ? 'bg-wine' : ''}`} />
          </button>
        ))}
        <button
          type="button"
          aria-label={reducedMotion ? 'Autoplay disabled by reduced-motion preference' : playing ? 'Pause services rotation' : 'Play services rotation'}
          aria-pressed={paused}
          disabled={reducedMotion}
          className="grid size-7 place-items-center text-wine disabled:opacity-50"
          onClick={() => setPaused(playing)}
        >
          <Icon name={playing ? 'pause-fill' : 'play-fill'} />
        </button>
      </div>
    </section>
  )
}
