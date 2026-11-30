import Link from "next/link";
import { Logo } from "@/components/logo";
import { Mail, MapPin, Phone } from "@/components/icons";
import { SITE } from "@/lib/constants";

const explore = [
  { href: "/dupattas", label: "Dupattas" },
  { href: "/custom", label: "Custom orders" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-plum/10 bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-espresso/70">
              Hand-painted dupattas and custom fabric art, made with care. Rang Boly Andaz Mehky.
            </p>
            <p className="mt-4 flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.16em] text-espresso/55">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sage" />
              Customization available
            </p>
            <p className="mt-5 text-[0.6rem] uppercase tracking-[0.2em] text-brass">
              Instagram · TikTok
            </p>
            <div className="mt-2 flex gap-4 text-sm text-espresso/70">
              <a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-plum">
                Instagram
              </a>
              <a href={SITE.tiktok} target="_blank" rel="noreferrer" className="hover:text-plum">
                TikTok
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="hover:text-plum">
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-brass">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-espresso/70">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-plum">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-brass">
              The studio
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-espresso/70">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <span>
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <a href={`mailto:${SITE.email}`} className="hover:text-plum">
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-plum">
                  {SITE.phone}
                </a>
              </li>
              <li className="pl-6 text-xs text-muted">{SITE.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-plum/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Rangreej · Hand-painted in Lahore, Pakistan
          </p>
          <p>Care: hand wash cold, dry in shade, never wring.</p>
        </div>
      </div>
    </footer>
  );
}
