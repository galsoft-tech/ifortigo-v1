import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <section className="ph1 lost">
      <div className="w">
        <h1>We can’t find <em>that page</em></h1>
        <p>The address may be wrong, or the page may have moved.</p>
        <div className="btns"><Link className="pill ink" href="/">Go to the home page</Link><Link className="pill out" href="/contact/">Contact us</Link></div>
        <Image src="/img/line.webp" alt="" width={1300} height={619} loading="eager" />
      </div>
    </section>
  )
}
