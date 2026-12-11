import { socials } from '../data/siteData'
import Icon from './Icon'

export default function SocialLinks({ footer = false }) {
  return (
    <div className={footer ? 'social-links flex justify-center' : 'social-links flex justify-center desktop:justify-start'}>
      {socials.map(({ name, url }) => (
        <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}
          className={footer ? 'grid size-9 place-items-center rounded-full bg-wine text-lg text-white' : 'text-2xl text-slate hover:text-wine'}>
          <Icon name={name.toLowerCase()} />
        </a>
      ))}
    </div>
  )
}
