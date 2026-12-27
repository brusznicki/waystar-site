import { useDocumentMeta } from "@/lib/use-document-meta";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heroBg from "@/assets/hero.jpg";

const capabilities = [
  { number: "01", title: "Full Servicing", body: "Primary servicing across the asset lifecycle — from boarding through resolution — with reporting packages tailored to each client's deal documents." },
  { number: "02", title: "Asset Verification", body: "Independent verification of asset existence, ownership, and key data points. Audit-grade documentation for investors and rating agencies." },
  { number: "03", title: "Cash Administration", body: "Waterfall administration, cash activity reconciliation, and payment statement review across structured transactions." },
  { number: "04", title: "Asset Management Support", body: "Outsourced asset management built around the structured-investment lifecycle. Modular engagements scaled to portfolio or single-asset level." }
];

const amssFeatures = [
  {
    label: "MODULAR DESIGN",
    body: "Our system entails a suite of services that clients can select on a portfolio basis or for each individual investment."
  },
  {
    label: "FULLY CUSTOMIZABLE",
    body: "Our system utilizes an intuitive set of modeling tools to support an array of transaction structures and asset classes."
  },
  {
    label: "ADVANCED AUTOMATION",
    body: "Our system automatically uploads collateral information and cash activity to generate user-defined reporting packages."
  },
  {
    label: "ENHANCED FLEXIBILITY",
    body: "Our system allows for ad-hoc reporting to facilitate trends analysis, covenant tracking and various types of financial forecasting."
  }
];

export default function HomePage() {
  useDocumentMeta(
    "Waystar Services | Specialty Finance Asset Servicing",
    "Waystar Services, LLC is a specialty finance asset servicer based in Annapolis, Maryland, providing institutional-grade servicing, backup servicing, custody, and asset management support to investment banks, institutional investors, and lenders.",
    "/",
  );

  return (
    <div className="flex flex-col min-h-screen">

      <Header />

      <main>
        {/* HERO */}
        <section
          className="relative w-full h-[60vh] md:h-[78vh] flex items-center bg-center bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url('${heroBg}')`,
            backgroundColor: "var(--ws-navy-dark)"
          }}
          data-testid="section-hero"
        >
          <div className="absolute inset-0 z-10" style={{ background: "linear-gradient(180deg, rgba(10,25,41,0.2) 0%, rgba(10,25,41,0.65) 100%)" }} />
          <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-[8%]">
            <div className="max-w-[720px] bg-[rgba(10,25,41,0.55)] backdrop-blur-[2px] p-8 md:p-10 rounded-sm">
              <div className="font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.14em] text-[13px] text-[#D4C5A5] mb-6">
                Waystar Services, LLC
              </div>
              <h1 className="font-[family-name:var(--ws-font-display)] font-normal text-[32px] md:text-[56px] leading-[1.15] tracking-[-0.02em] text-white max-w-[640px]">
                Recovery and servicing of specialty finance assets.
              </h1>
              <p className="font-[family-name:var(--ws-font-body)] font-normal text-[18px] leading-[1.6] text-[#C5CDD6] max-w-[540px] mt-6">
                Institutional-grade systems for institutional clients.
              </p>
            </div>
          </div>
        </section>

        {/* OVERVIEW */}
        <section id="overview" className="py-20 md:py-[120px] bg-[var(--ws-bg-white)]" style={{ scrollMarginTop: "80px" }} data-testid="section-overview">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <div className="inline-block border-b border-[var(--ws-accent)] pb-3 mb-6">
                <h2 className="font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.12em] text-[12px] md:text-[13px] text-[var(--ws-text-muted)]">
                  Overview
                </h2>
              </div>
              <h3 className="font-[family-name:var(--ws-font-display)] font-normal text-[28px] md:text-[38px] leading-[1.2] tracking-[-0.02em] text-[var(--ws-text-primary)]">
                A leader in the recovery and servicing of specialty finance assets.
              </h3>
            </div>
            <div className="md:col-span-7">
              <div className="font-[family-name:var(--ws-font-body)] font-normal text-[18px] leading-[1.7] text-[var(--ws-text-secondary)] max-w-[620px] flex flex-col gap-6">
                <p>
                  Waystar Services has built deep expertise in navigating complex due diligence, managing unique assets and bespoke situations, maintaining a tightly controlled transactional environment, and delivering effective asset management across the lifecycle of a specialty finance investment.
                </p>
                <p>
                  Our clients rely on institutional-grade systems and procedures purpose-built for specialty finance assets. Capabilities include full servicing, backup servicing, transition management, asset verification, custodian services, and asset management support services.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES GRID */}
        <section id="capabilities" className="py-20 md:py-[120px] bg-[var(--ws-bg-alt)]" style={{ scrollMarginTop: "80px" }} data-testid="section-capabilities">
          <div className="max-w-7xl mx-auto px-6 mb-16">
            <div className="inline-block border-b border-[var(--ws-accent)] pb-3 mb-6">
              <h2 className="font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.12em] text-[12px] md:text-[13px] text-[var(--ws-text-muted)]">
                Capabilities
              </h2>
            </div>
            <h3 className="font-[family-name:var(--ws-font-display)] font-normal text-[28px] md:text-[38px] leading-[1.2] tracking-[-0.02em] text-[var(--ws-text-primary)]">
              What we do.
            </h3>
          </div>

          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap) => (
              <div key={cap.number} className="bg-[var(--ws-bg-white)] border border-[var(--ws-border)] p-8 min-h-[220px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[var(--ws-shadow-md)] flex flex-col" data-testid={`capability-card-${cap.number}`}>
                <div className="font-[family-name:var(--ws-font-mono)] text-[13px] text-[var(--ws-accent)] mb-6">
                  {cap.number}
                </div>
                <h4 className="font-[family-name:var(--ws-font-display)] font-medium text-[18px] text-[var(--ws-text-primary)] mb-3">
                  {cap.title}
                </h4>
                <p className="font-[family-name:var(--ws-font-body)] font-normal text-[15px] leading-[1.6] text-[var(--ws-text-secondary)] mt-auto">
                  {cap.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* AMSS SECTION */}
        <section id="amss" className="py-20 md:py-[120px] bg-[var(--ws-navy-dark)]" style={{ scrollMarginTop: "80px" }} data-testid="section-amss">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <div className="inline-block border-b border-[var(--ws-accent)] pb-3 mb-6">
                <h2 className="font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.12em] text-[12px] md:text-[13px] text-[#D4C5A5]">
                  Asset Management Support Services
                </h2>
              </div>
              <h3 className="font-[family-name:var(--ws-font-display)] font-normal text-[28px] md:text-[38px] leading-[1.2] tracking-[-0.02em] text-white">
                A modular platform for structured investments.
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="font-[family-name:var(--ws-font-body)] font-normal text-[18px] leading-[1.7] text-[#C5CDD6] flex flex-col gap-6">
                <p>
                  Waystar's Asset Management Support Services platform is a suite of technology and operational solutions tailored to bespoke, structured investments across an array of asset classes. Clients select services on a portfolio basis or at the individual investment level, and Waystar customizes the engagement around transaction structure and asset class.
                </p>
                <p>
                  The platform serves private credit funds, institutional investors, asset managers, family offices, and other market participants holding portfolios of off-the-run specialty assets.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border-t border-l border-[#1F3A52]">
                {[
                  "Asset Verification", "Waterfall Administration",
                  "Cash Administration", "Cash Activity Reconciliation",
                  "Trends Analysis", "Report Generation",
                  "Payment Statement Review", "Asset Management Support"
                ].map((item) => (
                  <div key={item} className="border-b border-r border-[#1F3A52] p-6 hover:border-[var(--ws-accent)] transition-colors flex items-center">
                    <span className="font-[family-name:var(--ws-font-body)] font-normal text-[15px] text-[#C5CDD6]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TECHNOLOGY SECTION */}
        <section id="technology" className="py-20 md:py-[120px] bg-[var(--ws-bg-white)]" style={{ scrollMarginTop: "80px" }} data-testid="section-technology">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <div className="inline-block border-b border-[var(--ws-accent)] pb-3 mb-6">
                <h2 className="font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.12em] text-[12px] md:text-[13px] text-[var(--ws-text-muted)]">
                  Technology
                </h2>
              </div>
              <h3 className="font-[family-name:var(--ws-font-display)] font-normal text-[28px] md:text-[38px] leading-[1.2] tracking-[-0.02em] text-[var(--ws-text-primary)] max-w-[600px]">
                Proprietary Asset Management Technology
              </h3>
              <p className="font-[family-name:var(--ws-font-body)] font-normal text-[18px] leading-[1.7] text-[var(--ws-text-secondary)] max-w-[720px] mt-6">
                Through decades of experience managing portfolios of complex specialty assets, Waystar has developed and continually refined the only asset management system specifically tailored to accommodate bespoke, structured investments across an array of asset classes. Features of our system include:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {amssFeatures.map((feature) => (
                <div key={feature.label} className="border border-[var(--ws-border)] p-8 flex flex-col" data-testid={`tech-feature-${feature.label.replace(/\s+/g, "-").toLowerCase()}`}>
                  <div className="font-[family-name:var(--ws-font-mono)] font-normal text-[11px] uppercase tracking-[0.14em] text-[var(--ws-accent)] mb-5 leading-[1.4]">
                    {feature.label}
                  </div>
                  <p className="font-[family-name:var(--ws-font-body)] font-normal text-[15px] leading-[1.6] text-[var(--ws-text-secondary)]">
                    {feature.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE STRIP */}
        <section id="experience" className="py-20 md:py-[100px] bg-[var(--ws-bg-alt)]" style={{ scrollMarginTop: "80px" }} data-testid="section-experience">
          <div className="max-w-7xl mx-auto px-6 flex flex-col items-start md:items-center text-left md:text-center">
            <div className="inline-block border-b border-[var(--ws-accent)] pb-3 mb-6">
              <h2 className="font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.12em] text-[12px] md:text-[13px] text-[var(--ws-text-muted)]">
                Servicing Experience
              </h2>
            </div>
            <h3 className="font-[family-name:var(--ws-font-display)] font-normal text-[28px] md:text-[38px] leading-[1.2] tracking-[-0.02em] text-[var(--ws-text-primary)] mb-6">
              Built on $500 million of originations.
            </h3>
            <p className="font-[family-name:var(--ws-font-body)] font-normal text-[17px] leading-[1.6] text-[var(--ws-text-secondary)] max-w-[680px]">
              Waystar's principals have originated and serviced approximately $500 million of specialty finance assets across multiple jurisdictions. The team's experience spans primary and special servicing, custody, collections, foreclosure operations, and the full range of asset management responsibilities required by institutional capital providers.
            </p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 md:py-[100px] bg-[var(--ws-bg-white)]" style={{ scrollMarginTop: "80px" }} data-testid="section-contact">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <div className="inline-block border-b border-[var(--ws-accent)] pb-3 mb-6">
                <h2 className="font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.12em] text-[12px] md:text-[13px] text-[var(--ws-text-muted)]">
                  Contact
                </h2>
              </div>
              <h3 className="font-[family-name:var(--ws-font-display)] font-normal text-[28px] md:text-[38px] leading-[1.2] tracking-[-0.02em] text-[var(--ws-text-primary)] mb-8">
                Discuss a mandate.
              </h3>
              <div className="font-[family-name:var(--ws-font-body)] font-normal text-[17px] leading-[1.7] text-[var(--ws-text-primary)] flex flex-col gap-6">
                <div>
                  Waystar Services, LLC<br />
                  584 Bellerive Drive, Unit 3C<br />
                  Annapolis, MD 21409
                </div>
                <div className="flex flex-col items-start gap-1">
                  <span>Chris Brusznicki</span>
                  <a href="mailto:chris@waystarservices.com" className="hover:text-[var(--ws-accent)] hover:border-b hover:border-[var(--ws-accent)] transition-colors inline-block pb-[1px]" data-testid="contact-email">
                    chris@waystarservices.com
                  </a>
                  <a href="tel:4104977185" className="hover:text-[var(--ws-accent)] hover:border-b hover:border-[var(--ws-accent)] transition-colors inline-block pb-[1px]" data-testid="contact-phone">
                    (410) 497-7185
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 flex items-end">
              <p className="font-[family-name:var(--ws-font-body)] font-normal text-[16px] leading-[1.6] text-[var(--ws-text-secondary)]">
                Waystar Services engages with investment banks, institutional investors, and lenders on primary servicing, backup servicing, custody, and asset management support mandates. For new mandates or capability discussions, contact Chris Brusznicki directly.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
