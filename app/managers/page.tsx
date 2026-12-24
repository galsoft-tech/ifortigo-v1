import Link from "next/link"

import { Cta } from "@/components/cta"
import { FleetMap } from "@/components/fleet-map"
import { Approvals, Report } from "@/components/manager-tools"
import { TeamPane } from "@/components/screens"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta(
  "/managers/",
  "For managers: live routes, approvals and reports",
  "Follow routes and sales as they happen, approve discounts above a rep’s limit and build the reports you need."
)

export default function Managers() {
  return (
    <>
      <section className="ph1">
        <div className="w">
          <div className="head">
            <h1>Know how the day is going <em>before it ends</em></h1>
            <div>
              <p>Follow each route and each sale as it happens. Step in while there is still time to help.</p>
              <div className="btns"><Link className="pill ink" href="/contact/">Book a demo</Link><Link className="pill out" href="/features/">See all features</Link></div>
            </div>
          </div>
          <FleetMap />
          <p className="hint">Pick a van to see its stops. App screens on this site use sample data.</p>
        </div>
      </section>

      <section className="sec">
        <div className="w mt">
          <div><h2>Discounts stay within your limits</h2><p>Small discounts apply automatically. When a rep asks for more than their limit, the request comes to you, and the history is kept.</p></div>
          <Approvals />
        </div>
        <div className="w mt flip">
          <div><h2>Build the report you need</h2><p>View live dashboards, or build custom reports with Pentaho Saiku. Use sales trends and customer feedback to set targets.</p></div>
          <Report />
        </div>
        <div className="w mt">
          <div><h2>See who is on the road</h2><p>Attendance and leave are recorded in the same app, so you know which routes need cover.</p></div>
          <TeamPane />
        </div>
      </section>
      <Cta title="See your own routes on the map" />
    </>
  )
}
