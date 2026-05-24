import Link from "next/link";
import { Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-[var(--muted)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              Oak Builders
            </Link>
            <p className="text-[var(--muted-foreground)] mt-4 max-w-sm leading-relaxed">
              Professional remodeling and construction services across Illinois.
              Transforming spaces with quality craftsmanship since 2009.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="tel:8157620709"
                className="w-10 h-10 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center hover:border-[var(--accent)] transition-colors"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="mailto:1978joseg@gmail.com"
                className="w-10 h-10 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center hover:border-[var(--accent)] transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-3 text-[var(--muted-foreground)]">
              <li>Kitchen Remodeling</li>
              <li>Bathroom Remodeling</li>
              <li>Commercial Remodeling</li>
              <li>Drywall & Painting</li>
              <li>Flooring</li>
              <li>Door & Trim Installation</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-[var(--muted-foreground)]">
              <li>
                <a href="tel:8157620709" className="hover:text-[var(--accent)]">
                  815-762-0709
                </a>
              </li>
              <li>
                <a
                  href="mailto:1978joseg@gmail.com"
                  className="hover:text-[var(--accent)]"
                >
                  1978joseg@gmail.com
                </a>
              </li>
              <li>Serving Illinois</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            © {new Date().getFullYear()} Oak Builders. All rights reserved.
          </p>
          <p className="text-sm text-[var(--muted-foreground)]">
            <a
              href="https://oakbuilders.co"
              className="hover:text-[var(--accent)]"
            >
              oakbuilders.co
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
