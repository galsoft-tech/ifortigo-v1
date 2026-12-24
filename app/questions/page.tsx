import Image from "next/image"

import { Cta } from "@/components/cta"
import { questions } from "@/lib/content"
import { pageMeta } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata = pageMeta(
  "/questions/",
  "Questions about offline use, ERP, VAT and support",
  "Short answers about iFortigo: who it is for, working without internet, connecting to your ERP, VAT, data protection and support."
)

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
}

export default function Questions() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="ph1 qa">
        <div className="w faq">
          <div>
            <h1>Questions?<br />We have <em>answers</em></h1>
            <p>Can’t find yours? <a className="tx" href={site.whatsapp} target="_blank" rel="noopener">Ask us on WhatsApp</a>.</p>
            <Image className="ln" src="/img/line.webp" width={1300} height={619} alt="" loading="eager" />
          </div>
          <div>
            {questions.map(({ q, a }, i) => (
              <details key={q} name="faq" open={i === 0}>
                <summary>{q}</summary>
                <div className="an"><p>{a}</p><Image src="/img/icon.svg" alt="" width={38} height={38} /></div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
