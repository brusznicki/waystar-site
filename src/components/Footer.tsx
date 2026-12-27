import { WSMonogram } from "./WSMonogram";

export function Footer() {
  return (
    <footer className="bg-[var(--ws-navy-dark)] text-white pt-20" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          
          <div className="flex flex-col gap-6" data-testid="footer-col-1">
            <WSMonogram size={48} color="white" />
            <div className="text-[13px] leading-relaxed text-[#C5CDD6] font-[family-name:var(--ws-font-body)]">
              WAYSTAR SERVICES, LLC<br />
              A Maryland limited liability company
            </div>
          </div>

          <div className="flex flex-col gap-4" data-testid="footer-col-2">
            <h3 className="text-[13px] uppercase text-[var(--ws-accent)] tracking-wider">Office</h3>
            <div className="text-[14px] text-white font-[family-name:var(--ws-font-body)] leading-relaxed">
              584 Bellerive Drive, Unit 3C<br />
              Annapolis, MD 21409
            </div>
          </div>

          <div className="flex flex-col gap-4" data-testid="footer-col-3">
            <h3 className="text-[13px] uppercase text-[var(--ws-accent)] tracking-wider">Contact</h3>
            <div className="text-[14px] text-white font-[family-name:var(--ws-font-body)] leading-relaxed flex flex-col gap-1 items-start">
              <span>Chris Brusznicki</span>
              <a href="mailto:chris@waystarservices.com" className="hover:text-[var(--ws-accent)] hover:border-b hover:border-[var(--ws-accent)] transition-colors inline-block pb-[1px]" data-testid="footer-email">
                chris@waystarservices.com
              </a>
              <a href="tel:4104977185" className="hover:text-[var(--ws-accent)] hover:border-b hover:border-[var(--ws-accent)] transition-colors inline-block pb-[1px]" data-testid="footer-phone">
                (410) 497-7185
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-[#1F3A52] py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-[12px] text-[var(--ws-text-muted)] font-[family-name:var(--ws-font-body)]" data-testid="footer-copyright">
            © {new Date().getFullYear()} Waystar Services, LLC. All rights reserved.
          </p>
          <a
            href="https://taxlienfees.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] text-[var(--ws-text-muted)] hover:text-[var(--ws-accent)] transition-colors font-[family-name:var(--ws-font-body)]"
            data-testid="footer-taxlienfees-link"
          >
            Need a legal fee payoff for DC or MD?
          </a>
        </div>
      </div>
    </footer>
  );
}
