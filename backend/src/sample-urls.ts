/**
 * Sample Job URLs for Extraction
 *
 * These URLs represent real job postings from different platforms.
 * Your task is to extract structured data from these diverse sources.
 *
 * Platforms included:
 * - LinkedIn Jobs
 * - Greenhouse (ATS)
 * - Workday (Enterprise ATS)
 * - Work at a Startup (YC)
 * - Ashby (ATS)
 * - Company career pages
 *
 * Note: Job postings expire. If a URL is dead, that's a valid edge case to handle.
 */

export const SAMPLE_JOB_URLS = [
  // LinkedIn - Director PM
  'https://www.linkedin.com/jobs/view/4330765502/',

  // LinkedIn - Sr. PM Platform
  'https://www.linkedin.com/jobs/view/senior-product-manager-customer-management-platform-at-mindbody-4347740791/',

  // Greenhouse - Sr. PM Healthcare
  'https://job-boards.greenhouse.io/omadahealth/jobs/7402427',

  // Greenhouse - Sr. PM EdTech
  'https://job-boards.greenhouse.io/avelaeducation/jobs/5015819008',

  // Workday - VP Product
  'https://cardinalhealth.wd1.myworkdayjobs.com/EXT/job/US-Nationwide-FIELD/VP--Product-Management_20171790',

  // Work at a Startup - Founding PM
  'https://www.workatastartup.com/jobs/87437',

  // Work at a Startup - Principal PM AI
  'https://www.workatastartup.com/jobs/85129',

  // Ashby - Director Product
  'https://jobs.ashbyhq.com/scribd/7d03ecbf-55dd-4b48-a16c-a96a0377f1c9',

  // HiMarley (Greenhouse) - PM AI
  'https://www.himarley.com/job/?gh_jid=7567560003',

  // Lever - Example posting (may be expired)
  'https://jobs.lever.co/example-company/00000000-0000-0000-0000-000000000000',
]

export type SampleUrl = (typeof SAMPLE_JOB_URLS)[number]
