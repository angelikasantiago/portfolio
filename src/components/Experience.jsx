import { useState } from 'react'
import { experience } from '../data/experience'
import useScrollReveal from '../hooks/useScrollReveal'

export default function Experience() {
  const reveal = useScrollReveal('fade-up')

  return (
    <section id="experience" className="section wrap experience">
      <div {...reveal} className={`section-content ${reveal.className}`}>
        <h2 className="section-heading">Experience</h2>
        <ul className="experience-list">
          {experience.map((job, index) => (
            <ExperienceItem key={job.company} job={job} index={index} delay={index * 200} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function ExperienceItem({ job, index, delay }) {
  const reveal = useScrollReveal('fade-up', delay)
  const [expanded, setExpanded] = useState(index === 0)
  const detailsId = `experience-details-${index}`

  return (
    <li {...reveal} className={`experience-item${expanded ? ' is-expanded' : ''} ${reveal.className}`}>
      <div className="experience-item-header">
        <div className="experience-item-heading">
          <h3>{job.company}</h3>
          <p>{job.role}</p>
        </div>
        <button
          type="button"
          className="experience-toggle"
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={() => setExpanded(value => !value)}
        >
          <span>{expanded ? 'Hide Details' : 'View Details'}</span>
          <svg aria-hidden="true" focusable="false" viewBox="0 0 20 20" fill="none">
            <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div
        id={detailsId}
        className={`experience-details${expanded ? ' is-expanded' : ''}`}
        aria-hidden={!expanded}
        inert={!expanded}
      >
        <div className="experience-details-inner">
          <p className="experience-date">{job.dates}</p>
          <p className="experience-address">{job.address}</p>
          <ul className="experience-duties">
            {job.duties.map(duty => <li key={duty}>{duty}</li>)}
          </ul>
        </div>
      </div>
    </li>
  )
}
