import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { Cta } from "@/components/cta"
import { DemoVideo } from "@/components/demo-video"
import { ModuleIcon } from "@/components/module-icon"
import { Sides } from "@/components/sides"
import { Try } from "@/components/tries"
import { modules } from "@/lib/content"
import { pageMeta } from "@/lib/seo"
import { photos, toolPages } from "@/lib/tool-pages"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return modules.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const { title, description } = toolPages[slug].meta
  return pageMeta(`/features/${slug}/`, title, description)
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params
  const page = toolPages[slug]
  const name = modules.find((m) => m.slug === slug)!.name
  const next = page.next.map((s) => modules.find((m) => m.slug === s)!)

  return (
    <>
      <section className="ph1 fp">
        <div className="w">
          <nav className="crumb" aria-label="Breadcrumb"><Link href="/features/">Features</Link><span aria-hidden="true">/</span><span aria-current="page">{name}</span></nav>
          <div className="head">
            <h1>{page.h1[0]} <em>{page.h1[1]}</em></h1>
            <div>
              <p>{page.lead}</p>
              <div className="btns"><Link className="pill ink" href="/contact/">Book a demo</Link><a className="pill out" href="#try">Try it yourself</a></div>
            </div>
          </div>
          <DemoVideo clip={page.clip} side />
          <p className="hint">App screens on this page use sample data.</p>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <h2 className="narrow">{page.change.title[0]} <span className="g">{page.change.title[1]}</span></h2>
          <table className="swap">
            <thead><tr><th scope="col">Without iFortigo</th><th scope="col">With iFortigo</th></tr></thead>
            <tbody>{page.change.rows.map(([before, after]) => <tr key={before}><td>{before}</td><td>{after}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="sec flush" id="try">
        <div className="w">
          <div className="mid"><h2>{page.try.title}</h2><p>{page.try.text}</p></div>
          <Try slug={slug} />
        </div>
      </section>

      <section className="dk sec"><Sides {...page.sides} /></section>

      <section className="sec">
        <div className="w duo">
          <Image {...photos[page.photo]} alt={photos[page.photo].alt} />
          <div>
            <h2>Good to know</h2>
            <div className="qs">{page.asked.map(({ q, a }) => <details key={q} name="asked"><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
        </div>
      </section>

      <section className="sec flush">
        <div className="w">
          <h2>Works well <span className="g">together with</span></h2>
          <ul className="tl t3">
            {next.map((m) => <li key={m.slug}><Link href={`/features/${m.slug}/`}><span className="i"><ModuleIcon slug={m.slug} /></span><h3>{m.name}</h3><p>{m.lead}</p></Link></li>)}
          </ul>
        </div>
      </section>
      <Cta title={page.cta} />
    </>
  )
}
