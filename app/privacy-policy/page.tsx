import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta(
  "/privacy-policy/",
  "Privacy policy",
  "How iFortigo collects, uses, protects and stores personal information."
)

const contents = [
  ["introduction", "Introduction"],
  ["collection", "What we collect"],
  ["consent", "Consent and use"],
  ["protection", "Data protection"],
  ["disclosure", "Disclosure, storage and cookies"],
  ["rights", "Your rights"],
  ["updates", "Policy updates"],
]

export default function PrivacyPolicy() {
  return (
    <>
      <section className="ph1 short"><div className="w"><h1>Privacy policy</h1></div></section>
      <div className="w grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_2.4fr]">
        <nav aria-label="On this page" className="flex flex-col gap-3 rounded-2xl bg-muted p-6 lg:sticky lg:top-28 lg:self-start">
          {contents.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="w-fit rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
              {label}
            </a>
          ))}
        </nav>
        <article className="flex max-w-prose flex-col gap-10 text-lg leading-relaxed text-muted-foreground [&_h2]:mb-3 [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:text-foreground [&_h2:not(:first-child)]:mt-10 [&_li]:mt-2 [&_p]:mt-3 [&_section]:scroll-mt-4 [&_ul]:list-disc [&_ul]:pl-5">
        <section id="introduction">
          <h2>Privacy and Personal Data Protection Policy</h2>
          <p>
            Privacy and personal data protection are of utmost importance to the iFortigo application. This policy explains how we manage personal information for users who contact our website or register to use iFortigo services. By contacting the website or registering for iFortigo services, you agree to this policy.
          </p>
        </section>

        <section id="collection">
          <h2>Collection of Personal Information</h2>
          <p>
            iFortigo provides software that helps business owners manage sales and delivery operations efficiently and securely. To support these services, we may collect personal information such as:
          </p>
          <ul>
            <li>Name, occupation, ID number, address, workplace, postal code, phone number, and email address.</li>
            <li>Tax information, accounting and financial details, business registration information, credit card details, and related business data.</li>
            <li>Information provided when you register, contact support, or use our services.</li>
          </ul>
          <p>You may choose not to provide certain personal data, but doing so may limit access to parts of our services.</p>
        </section>

        <section id="consent">
          <h2>Consent to Use Personal Information</h2>
          <p>
            By registering for any iFortigo service, you consent to the collection and use of your data for service-related purposes as described in this Privacy Policy and the applicable Terms of Service.
          </p>
          <h2>Use of Personal Data</h2>
          <ul>
            <li>To identify and verify your identity.</li>
            <li>To deliver, operate, and improve our services.</li>
            <li>To communicate updates, support information, and service changes.</li>
            <li>To conduct marketing, training, and other service-related communication.</li>
            <li>To comply with legal and regulatory requirements.</li>
          </ul>
        </section>

        <section id="protection">
          <h2>Responsibility and Data Protection Standards</h2>
          <p>
            You are responsible for keeping your account password confidential and should notify the company immediately if you suspect unauthorized access. The company follows strict security standards to protect your personal data against unauthorized access, misuse, or damage.
          </p>
          <ul>
            <li>Use of internationally recognized cloud infrastructure.</li>
            <li>SSL-encrypted data transmission.</li>
            <li>Secure systems and controls to protect stored information.</li>
          </ul>
        </section>

        <section id="disclosure">
          <h2>Disclosure of Personal Data and Overseas Storage</h2>
          <p>
            Personal data will not be disclosed to external parties except where you provide explicit consent, request disclosure, or disclosure is required by law, including court orders or other legal processes.
          </p>
          <p>
            We may store data using globally recognized cloud providers, including systems hosted outside your country. By registering with iFortigo, you acknowledge and accept that data may be stored in overseas cloud systems.
          </p>
          <h2>Cookies and Non-Personal Data</h2>
          <ul>
            <li>Cookies help improve user experience and support website analytics.</li>
            <li>Non-personal data may be used to understand service usage and improve product effectiveness.</li>
            <li>You may disable cookies, though some website functionality may be limited.</li>
          </ul>
        </section>

        <section id="rights">
          <h2>User Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Withhold certain personal information.</li>
            <li>Opt out of receiving marketing communication from iFortigo.</li>
            <li>Contact the company with questions, suggestions, or privacy complaints.</li>
          </ul>
          <p>If you provide third-party data, you confirm that you have the legal right or explicit consent to do so and that you have informed the data owner accordingly.</p>
        </section>

        <section id="updates">
          <h2>Policy Updates</h2>
          <p>
            This Privacy Policy may be updated or amended from time to time without prior notice to keep it current and effective. Users are encouraged to review this page whenever they visit or use the website.
          </p>
        </section>
        </article>
      </div>
    </>
  )
}
