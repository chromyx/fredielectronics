import { notFound } from 'next/navigation'
import { JobPage } from '@/components/JobPage'
import { getJobPage } from '@/lib/getHomeData'
import { jobPath } from '@/lib/routes'
import { alternates, SITE_URL } from '@/lib/seo'

export const dynamic = 'force-dynamic'

const LOCALE = 'sq' as const
const OTHER = 'en' as const

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const data = await getJobPage(LOCALE, slug)
  if (!data) return {}
  const { job } = data
  const title = `${job.title} – Fredi Electronics`
  return {
    title,
    description: job.summary,
    alternates: alternates(jobPath('sq', slug), jobPath('en', slug), LOCALE),
    // the preview people see when the link is shared on WhatsApp, LinkedIn or Facebook
    openGraph: { title, description: job.summary, url: jobPath(LOCALE, slug), type: 'website', siteName: 'Fredi Electronics', images: ['/brand/og-careers.png'] },
    ...(job.open ? {} : { robots: { index: false } }),
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const data = await getJobPage(LOCALE, slug)
  if (!data) notFound()
  return <JobPage data={data} altHref={jobPath(OTHER, slug)} url={SITE_URL + jobPath(LOCALE, slug)} siteUrl={SITE_URL} />
}
