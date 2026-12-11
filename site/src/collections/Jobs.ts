import type { CollectionConfig } from 'payload'

// Job openings shown under "Karriera" (/karriera, English /en/careers). Each one has its own shareable page.
export const EMPLOYMENT_TYPES = [
  { label: 'Full-time · Me kohë të plotë', value: 'full' },
  { label: 'Part-time · Me kohë të pjesshme', value: 'part' },
  { label: 'Internship · Praktikë', value: 'intern' },
  { label: 'Contract · Me kontratë', value: 'contract' },
  { label: 'Seasonal · Sezonal', value: 'seasonal' },
]

// Albanian letters become plain ones in web addresses: "Teknik për instalime" -> teknik-per-instalime
export const slugify = (s: string) =>
  s.toLowerCase().replace(/ë/g, 'e').replace(/ç/g, 'c')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80)

export const Jobs: CollectionConfig = {
  slug: 'jobs',
  labels: { singular: 'Job opening', plural: 'Jobs (Karriera)' },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'location', 'employmentType', 'closesAt', 'published'],
    description: 'Open positions shown on the "Karriera" page. Each job gets its own link you can share. Switch the language at the top to add the English text.',
  },
  defaultSort: '-createdAt',
  access: {
    // visitors (and the public API) only ever see published openings
    read: ({ req }) => (req.user ? true : { published: { equals: true } }),
  },
  hooks: {
    beforeValidate: [({ data }) => {
      if (data && !data.slug && typeof data.title === 'string') data.slug = slugify(data.title)
      return data
    }],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', required: true, localized: true, label: 'Job title', admin: { width: '60%', description: 'e.g. "Teknik për instalime LED"' } },
        { name: 'slug', type: 'text', unique: true, index: true, label: 'Web address', admin: { width: '40%', description: 'Filled in from the title. Becomes fredielectronics.com/karriera/<this>. Do not change once shared.' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'department', type: 'text', localized: true, label: 'Department', admin: { width: '33%', description: 'e.g. Instalime, Shitje, Zyrë' } },
        { name: 'location', type: 'text', localized: true, label: 'Location', defaultValue: 'Tiranë', admin: { width: '33%' } },
        { name: 'employmentType', type: 'select', options: EMPLOYMENT_TYPES, defaultValue: 'full', required: true, label: 'Type', admin: { width: '34%' } },
      ],
    },
    { name: 'summary', type: 'textarea', required: true, localized: true, label: 'Short description', admin: { description: '2–3 sentences. Shown in the list and in the preview when the link is shared.' } },
    { name: 'responsibilities', type: 'textarea', localized: true, label: 'Responsibilities', admin: { description: 'One point per line.' } },
    { name: 'requirements', type: 'textarea', localized: true, label: 'Requirements', admin: { description: 'One point per line.' } },
    { name: 'benefits', type: 'textarea', localized: true, label: 'What we offer', admin: { description: 'One point per line.' } },
    { name: 'published', type: 'checkbox', label: 'Show on website', defaultValue: true, admin: { position: 'sidebar' } },
    { name: 'showSalary', type: 'checkbox', label: 'Show salary', defaultValue: false, admin: { position: 'sidebar' } },
    {
      name: 'salary', type: 'text', localized: true, label: 'Salary',
      admin: { position: 'sidebar', condition: (data) => Boolean(data?.showSalary), description: 'e.g. 700–900 € / muaj (neto)' },
    },
    { name: 'closesAt', type: 'date', label: 'Application deadline', admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' }, description: 'Optional. After this day the job leaves the list (its link still works and says it is closed).' } },
    { name: 'applyEmail', type: 'email', label: 'Applications go to', admin: { position: 'sidebar', description: 'Optional. Empty = the email from Site settings.' } },
  ],
}
