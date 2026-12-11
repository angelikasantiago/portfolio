import useScrollReveal from '../hooks/useScrollReveal'
import { images } from '../data/siteData'

export default function About() {
  const reveal = useScrollReveal('fade-up')

  return (
    <section id="about" {...reveal} className={`wrap ${reveal.className}`}>
      <h2 className="section-heading">About</h2>
      <div className="grid items-start gap-x-6 desktop:grid-cols-12">
        <div className="div-img-bg border-[20px] border-wine pb-[30px] desktop:col-span-4">
          <picture className="about-img">
            <source type="image/avif" srcSet={images.portrait.avif} sizes="(min-width: 1400px) 400px, (min-width: 1200px) 350px, (min-width: 992px) 300px, 100vw" />
            <source type="image/webp" srcSet={images.portrait.webp} sizes="(min-width: 1400px) 400px, (min-width: 1200px) 350px, (min-width: 992px) 300px, 100vw" />
            <img src={images.portrait.fallback} alt="Angelika Santiago smiling" width="1896" height="2048" loading="lazy" className="-mt-[60px] ml-10 h-[400px] w-full object-cover shadow-xl" />
          </picture>
        </div>
        <div className="about-descr desktop:col-span-7 desktop:col-start-6 desktop:mt-6">
          <p className="p-heading">I'm a Software Engineer and UI/UX designer based in the Philippines.</p>
          <p className="separator mt-4">I design and build web applications from first sketch to deployment, working mainly with JavaScript Frameworks, Laravel, TypeScript, and Tailwind.</p>
          <p className="separator mt-4">I built my first website at 12, and I've been building for the web ever since. As I handle both design and development, I can take a product from user flow to working code without losing the details in between.</p>
          <p className="separator mt-4">When I'm not designing or coding, I'm usually traveling and photographing nature.</p>
        </div>
      </div>
    </section>
  )
}
