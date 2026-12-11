import { CareersPage } from '@/components/CareersPage'
import { getCareersPage } from '@/lib/getHomeData'
import { careersPath } from '@/lib/routes'
import { alternates } from '@/lib/seo'
import { JOB_UI } from '@/lib/jobsUi'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: `${JOB_UI.sq.title} – Fredi Electronics`,
  description: JOB_UI.sq.lead,
  alternates: alternates(careersPath('sq'), careersPath('en'), 'sq'),
}

export default async function Page() {
  const data = await getCareersPage('sq')
  return <CareersPage data={data} altHref={careersPath('en')} />
}
