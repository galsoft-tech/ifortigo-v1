import { ContactForm } from "@/components/contact-form"
import { WhatsAppIcon } from "@/components/whatsapp"
import { pageMeta } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata = pageMeta(
  "/contact/",
  "Book a demo",
  "Tell us how your team sells today and we will reply within 24 hours to arrange an iFortigo demo."
)

export default function Contact() {
  return (
    <section className="ph1 con">
      <div className="w">
        <div>
          <h1>See iFortigo on <em>your own routes</em></h1>
          <p>Send us your details and we’ll reply within 24 hours to arrange a demo.</p>
          <ul className="lines">
            <li>We show the app using the way your team sells</li>
            <li>We explain how your ERP would connect</li>
            <li>You can ask us anything</li>
          </ul>
          <a className="pill out" href={site.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon width={18} height={18} /> Message us on WhatsApp</a>
        </div>
        <div className="fbox"><ContactForm /></div>
      </div>
    </section>
  )
}
