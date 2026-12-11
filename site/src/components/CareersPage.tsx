'use client'

import React from 'react'
import type { CareersPageData } from '@/lib/getHomeData'
import { homePath, jobPath } from '@/lib/routes'
import { UI } from '@/lib/ui'
import { JOB_UI } from '@/lib/jobsUi'
import { Icon, IconSprite } from './Icons'
import { Header } from './Header'
import { Footer } from './Footer'
import { usePageMotion } from './PageBits'

/** "Karriera": open positions, or an invitation to send a CV when there are none. */
export function CareersPage({ data, altHref }: { data: CareersPageData; altHref: string }) {
  const { shell, jobs } = data
  const { locale, settings } = shell
  const t = JOB_UI[locale]
  const ui = UI[locale]
  usePageMotion()
  const cvMail = settings.email2 || settings.email
  const cvHref = `mailto:${cvMail}?subject=${encodeURIComponent(t.cv_subject)}`

  return (
    <>
      <IconSprite />
      <Header shell={shell} altHref={altHref} cur="careers" />
      <main>
        <section className="c-hero jobs-hero"><div className="pad">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href={homePath(locale)}>{ui.home}</a><span aria-hidden="true">/</span><span>{t.title}</span>
          </nav>
          <h1 className="p-title">{t.title}</h1>
          <p className="p-lead">{t.lead}</p>
        </div></section>

        <section className="section jobs"><div className="pad">
          {jobs.length > 0 ? (
            <>
              <h2 className="jobs-h">{t.open}</h2>
              <ul className="job-list">
                {jobs.map((j) => (
                  <li key={j.slug}>
                    <a className="job-row" href={jobPath(locale, j.slug)}>
                      <div>
                        <h3>{j.title}</h3>
                        {j.summary && <p>{j.summary}</p>}
                        <ul className="job-chips">
                          {j.department && <li>{j.department}</li>}
                          {j.location && <li>{j.location}</li>}
                          <li>{t.types[j.type] || j.type}</li>
                          {j.salary && <li className="pay">{j.salary}</li>}
                          {j.closesLabel && <li className="due">{t.deadline}: {j.closesLabel}</li>}
                        </ul>
                      </div>
                      <Icon id="i-arrow" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="job-spont">{t.spont} <a href={cvHref}>{cvMail}</a></p>
            </>
          ) : (
            <div className="job-empty">
              <h2>{t.none_h}</h2>
              <p>{t.none_p}</p>
              <a className="btn navy" href={cvHref}><Icon id="i-mail" /><span>{t.send_cv}</span></a>
            </div>
          )}
        </div></section>
      </main>
      <Footer shell={shell} />
    </>
  )
}
