import { useDocumentMeta } from "@/lib/use-document-meta";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const team = [
  {
    name: "Chris Brusznicki",
    title: "Founder & Principal",
    photo: "/team/chris.jpg",
    bio: "Chris Brusznicki brings over 20 years of specialty finance and real estate investment experience to Waystar Services. He has raised over $500 million in financing as a principal and has supervised servicing and legal operations for thousands of asset-level actions.\n\nChris is a graduate of Northwestern University School of Law, where he earned his Juris Doctor cum laude. He is licensed to practice law in Illinois and Maryland and is the founder of Rimmon Hill LLC, an Annapolis-based real estate law firm focused on tax lien foreclosures and real estate transactional work.",
    credentials: [
      "Juris Doctor, cum laude — Northwestern University School of Law",
      "Licensed in Illinois and Maryland",
      "$500M+ raised as a principal in specialty finance",
      "20+ years of specialty finance and real estate investment experience"
    ]
  },
  {
    name: "Marisa Mullins, MBA, J.D.",
    title: "General Counsel",
    photo: "/team/marisa.jpg",
    bio: "Marisa Mullins is a Maryland-licensed real estate attorney with deep expertise across the spectrum of real estate and specialty finance legal matters. She previously served as part of the in-house counsel team for one of the nation's largest commercial real estate firms and has been involved in the development of over one million square feet of mixed-use real estate.\n\nMarisa has completed more than 1,500 real estate transactions and negotiated 500+ commercial leases, including engagements with Fortune 500 companies. She brings 15+ years of real estate development experience to Waystar Services, covering acquisitions, condominium and ground lease structures, land use, and commercial leasing.",
    credentials: [
      "Juris Doctor — Widener University, Delaware Law School",
      "MBA — Wilmington University",
      "Licensed to practice in Maryland",
      "Nationally certified mediator",
      "1,500+ real estate transactions completed"
    ]
  },
  {
    name: "Shirley Owens",
    title: "Director of Legal Operations",
    photo: "/team/shirley.jpg",
    bio: "Shirley Owens brings nearly two decades of specialized experience in real estate and association law to Waystar Services. Her background includes managing legal operations at a leading Maryland firm focused on condominium and homeowners association representation, where she previously ran an office of 15 paralegals.\n\nShirley has managed more than 1,500 client files. Her expertise spans covenant enforcement, document drafting and interpretation, contract review, corporate governance, title research, court e-filing, and the recovery of delinquent assessment accounts.",
    credentials: [
      "Nearly 20 years of legal operations experience",
      "Previously led office of 15 paralegals",
      "1,500+ client files managed",
      "Title research and court e-filing expertise"
    ]
  }
];

export default function AboutPage() {
  useDocumentMeta(
    "About | Waystar Services",
    "Waystar Services is led by Chris Brusznicki, a specialty finance principal with approximately $500 million of originations and 20+ years of investment experience. Based in Annapolis, Maryland.",
  );

  return (
    <div className="flex flex-col min-h-screen">

      <Header />

      <main>
        {/* HEADER STRIP */}
        <section className="bg-[var(--ws-navy-dark)] w-full h-[240px] flex flex-col items-center justify-center text-center px-6" data-testid="about-header-strip">
          <div className="font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.14em] text-[13px] text-[var(--ws-accent)] mb-4">
            ABOUT WAYSTAR SERVICES
          </div>
          <h1 className="font-[family-name:var(--ws-font-display)] font-normal text-[36px] md:text-[48px] tracking-[-0.02em] text-white">
            The firm.
          </h1>
        </section>

        {/* FIRM OVERVIEW */}
        <section className="py-20 md:py-[120px] bg-[var(--ws-bg-white)]" data-testid="section-firm-overview">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4 lg:col-span-3">
              <div className="inline-block border-b border-[var(--ws-accent)] pb-3 min-w-[24px]">
                <h2 className="font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.12em] text-[12px] md:text-[13px] text-[var(--ws-text-muted)]">
                  Our Firm
                </h2>
              </div>
            </div>
            <div className="md:col-span-8 lg:col-span-7">
              <div className="font-[family-name:var(--ws-font-body)] font-normal text-[18px] leading-[1.7] text-[var(--ws-text-secondary)] flex flex-col gap-6">
                <p>
                  Waystar Services, LLC is a specialty finance asset servicer based in Annapolis, Maryland. The firm was established to provide institutional-grade servicing, backup servicing, custody, and asset management support to investment banks, institutional investors, and lenders deploying capital into specialty finance.
                </p>
                <p>
                  Waystar's leadership has originated approximately $500 million of specialty finance assets and has supervised legal and servicing operations across thousands of asset-level actions. The firm operates with the speed, technology, and discipline that institutional capital expects.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TEAM SECTION */}
        <section className="py-20 md:py-[120px] bg-[var(--ws-bg-alt)]" data-testid="section-team">
          <div className="max-w-7xl mx-auto px-6 mb-16 text-center flex flex-col items-center">
            <div className="inline-block border-b border-[var(--ws-accent)] pb-3 mb-6 min-w-[24px]">
              <h2 className="font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.12em] text-[12px] md:text-[13px] text-[var(--ws-text-muted)]">
                Leadership
              </h2>
            </div>
            <h3 className="font-[family-name:var(--ws-font-display)] font-normal text-[28px] md:text-[38px] leading-[1.2] tracking-[-0.02em] text-[var(--ws-text-primary)]">
              The people behind the platform.
            </h3>
          </div>

          <div className="max-w-[1100px] mx-auto px-6 flex flex-col gap-8">
            {team.map((person, i) => (
              <div key={i} className="bg-[var(--ws-bg-white)] border border-[var(--ws-border)] p-8 md:p-12 flex flex-col md:flex-row gap-10 md:gap-12" data-testid={`team-card-${i}`}>
                <div className="w-full md:w-[30%] shrink-0">
                  <img
                    src={person.photo}
                    alt={person.name}
                    className="w-full aspect-square md:w-[240px] md:h-[240px] object-cover object-top border border-[var(--ws-accent)] mx-auto md:mx-0"
                  />
                </div>
                
                <div className="w-full md:w-[70%] flex flex-col">
                  <h4 className="font-[family-name:var(--ws-font-display)] font-medium text-[26px] text-[var(--ws-navy-dark)] mb-1">
                    {person.name}
                  </h4>
                  <div className="font-[family-name:var(--ws-font-body)] font-normal text-[14px] uppercase tracking-[0.12em] text-[var(--ws-accent)] mb-6">
                    {person.title}
                  </div>
                  
                  <div className="font-[family-name:var(--ws-font-body)] font-normal text-[16px] leading-[1.7] text-[var(--ws-text-secondary)] mb-8 whitespace-pre-wrap">
                    {person.bio}
                  </div>
                  
                  <ul className="flex flex-col gap-2 mt-auto">
                    {person.credentials.map((cred, j) => (
                      <li key={j} className="flex items-start gap-3 font-[family-name:var(--ws-font-body)] font-normal text-[14px] text-[var(--ws-text-muted)]">
                        <span className="text-[var(--ws-accent)] leading-[1.6]">—</span>
                        <span className="leading-[1.6]">{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT PAGE CLOSER */}
        <section className="py-[80px] bg-[var(--ws-bg-white)]" data-testid="section-about-closer">
          <div className="max-w-[560px] mx-auto px-6 text-center font-[family-name:var(--ws-font-body)] font-normal text-[17px] leading-[1.7] text-[var(--ws-text-secondary)]">
            For mandates, capability discussions, or general inquiries, contact Chris Brusznicki at{' '}
            <a href="mailto:chris@waystarservices.com" className="text-[var(--ws-text-primary)] hover:text-[var(--ws-accent)] hover:border-b hover:border-[var(--ws-accent)] transition-colors inline-block pb-[1px]" data-testid="about-closer-email">
              chris@waystarservices.com
            </a>{' '}
            or{' '}
            <a href="tel:4104977185" className="text-[var(--ws-text-primary)] hover:text-[var(--ws-accent)] hover:border-b hover:border-[var(--ws-accent)] transition-colors inline-block pb-[1px]" data-testid="about-closer-phone">
              (410) 497-7185
            </a>
            .
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
