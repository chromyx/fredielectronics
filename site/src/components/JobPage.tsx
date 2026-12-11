'use client'

import React, { useState } from 'react'
import type { JobPageData } from '@/lib/getHomeData'
import { careersPath, homePath } from '@/lib/routes'
import { UI } from '@/lib/ui'
import { JOB_UI } from '@/lib/jobsUi'
import { Icon, IconSprite } from './Icons'
import { Header } from './Header'
import { Footer } from './Footer'
import { usePageMotion } from './PageBits'

// schema.org values Google Jobs understands
const SCHEMA_TYPE: Record<string, string> = { full: 'FULL_TIME', part: 'PART_TIME', intern: 'INTERN', contract: 'CONTRACTOR', seasonal: 'TEMPORARY' }

/** One job opening, with a link that can be shared on its own. */
export function JobPage({ data, altHref, url, siteUrl }: { data: JobPageData; altHref: string; url: string; siteUrl: string }) {
  const { shell, job: j } = data
  const { locale, settings } = shell
  const t = JOB_UI[locale]
  const ui = UI[locale]
  usePageMotion()
  const [copied, setCopied] = useState(false)

  const mail = `mailto:${j.applyEmail}?subject=${encodeURIComponent(t.subject(j.title))}`
  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(t.wa_msg(j.title))}`
  const share = {
    wa: `https://wa.me/?text=${encodeURIComponent(`${j.title} – Fredi Electronics\n${url}`)}`,
    in: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    fb: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* clipboard blocked: the address bar still has the link */ }
  }

  // Google Jobs listing data
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: j.title,
    description: [j.summary, ...[[t.resp, j.responsibilities], [t.req, j.requirements], [t.offer, j.benefits]]
      .filter(([, l]) => (l as string[]).length).map(([h, l]) => `${h}:\n- ${(l as string[]).join('\n- ')}`)].join('\n\n'),
    datePosted: j.postedAt.slice(0, 10),
    ...(j.closesAt ? { validThrough: j.closesAt } : {}),
    employmentType: SCHEMA_TYPE[j.type] || 'FULL_TIME',
    hiringOrganization: { '@type': 'Organization', name: 'Fredi Electronics sh.p.k.', sameAs: siteUrl, logo: `${siteUrl}/brand/logo-black.png` },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: settings.address, addressLocality: j.location || 'Tiranë', addressCountry: 'AL' } },
    directApply: false,
    url,
  }

  return (
    <>
      <IconSprite />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <Header shell={shell} altHref={altHref} cur="careers" />
      <main>
        <section className="c-hero job-hero"><div className="pad">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href={homePath(locale)}>{ui.home}</a><span aria-hidden="true">/</span>
            <a href={careersPath(locale)}>{t.title}</a>
          </nav>
          <h1 className="p-title job-title">{j.title}</h1>
          <ul className="job-chips">
            {j.department && <li>{j.department}</li>}
            {j.location && <li>{j.location}</li>}
            <li>{t.types[j.type] || j.type}</li>
            {j.salary && <li className="pay">{j.salary}</li>}
          </ul>
          {!j.open && <p className="job-closed">{t.closed}</p>}
        </div></section>

        <section className="section job-body"><div className="pad job-grid">
          <article className="job-main">
            {j.summary.split(/\n\s*\n/).map((p, i) => <p key={i} className="job-summary">{p}</p>)}
            {([[t.resp, j.responsibilities], [t.req, j.requirements], [t.offer, j.benefits]] as [string, string[]][])
              .filter(([, l]) => l.length > 0)
              .map(([h, l]) => (
                <div key={h} className="job-block">
                  <h2>{h}</h2>
                  <ul className="job-points">{l.map((x, i) => <li key={i}>{x}</li>)}</ul>
                </div>
              ))}
          </article>

          <aside className="job-side">
            <div className="job-card">
              <dl>
                <div><dt>{t.type}</dt><dd>{t.types[j.type] || j.type}</dd></div>
                {j.location && <div><dt>{t.location}</dt><dd>{j.location}</dd></div>}
                {j.salary && <div><dt>{t.salary}</dt><dd>{j.salary}</dd></div>}
                {j.closesLabel && <div><dt>{t.deadline}</dt><dd>{j.closesLabel}</dd></div>}
                <div><dt>{t.posted}</dt><dd>{j.postedLabel}</dd></div>
              </dl>
              {j.open && (
                <>
                  <a className="btn navy" href={mail}><Icon id="i-mail" /><span>{t.apply_mail}</span></a>
                  <a className="btn wa-b" href={wa} target="_blank" rel="noopener"><Icon id="i-wa" /><span>{t.apply_wa}</span></a>
                  <p className="job-note">{t.apply_note(j.applyEmail)}</p>
                </>
              )}
              <div className="job-share">
                <span>{t.share}</span>
                <a href={share.wa} target="_blank" rel="noopener" aria-label="WhatsApp"><Icon id="i-wa" /></a>
                <a href={share.in} target="_blank" rel="noopener" aria-label="LinkedIn"><Icon id="i-in" /></a>
                <a href={share.fb} target="_blank" rel="noopener" aria-label="Facebook"><Icon id="i-fb" /></a>
                <button type="button" onClick={copy}>{copied ? t.copied : t.copy}</button>
              </div>
            </div>
          </aside>
        </div></section>

        <nav className="pad job-back"><a className="btn outline" href={careersPath(locale)}><span>{t.all}</span><Icon id="i-arrow" /></a></nav>
      </main>
      <Footer shell={shell} />
    </>
  )
}
