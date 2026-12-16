import { Download, Mail } from 'lucide-react'
import { site } from '../data/site'
import { mailtoLink } from '../lib/contact'

/** Downloads the CV once site.cvFile is set; until then it requests one by email. */
export default function CvButton() {
  if (site.cvFile) {
    return (
      <a href={import.meta.env.BASE_URL + site.cvFile} download className="btn btn-gold">
        <Download aria-hidden="true" className="size-4" />
        Download CV
      </a>
    )
  }
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <a href={mailtoLink('CV request')} className="btn btn-gold">
        <Mail aria-hidden="true" className="size-4" />
        Request CV
      </a>
      <p className="text-sm text-muted">PDF download coming soon.</p>
    </div>
  )
}
