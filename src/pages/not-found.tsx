import { Link } from "wouter";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  useDocumentMeta("Page not found | Waystar Services", "This page does not exist.");

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 md:py-[120px] bg-[var(--ws-bg-white)]" data-testid="section-not-found">
        <h1 className="mb-8">
          <span className="block font-[family-name:var(--ws-font-body)] font-medium uppercase tracking-[0.14em] text-[13px] text-[var(--ws-text-muted)] mb-4">
            404
          </span>{" "}
          <span className="block font-[family-name:var(--ws-font-display)] font-normal text-[36px] md:text-[48px] tracking-[-0.02em] text-[var(--ws-text-primary)]">
            Page not found
          </span>
        </h1>
        <Link
          href="/"
          className="font-[family-name:var(--ws-font-body)] text-[17px] text-[var(--ws-text-primary)] border-b border-[var(--ws-accent)] hover:text-[var(--ws-accent)] transition-colors pb-[1px]"
          data-testid="not-found-home-link"
        >
          Go to the home page
        </Link>
      </main>

      <Footer />
    </div>
  );
}
