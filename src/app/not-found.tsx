import Link from "next/link";
import { Sparkle } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center sm:py-32">
        <Sparkle className="h-7 w-7 text-brass" />
        <p className="eyebrow mt-6">404</p>
        <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.4rem)] font-light leading-tight text-plum">
          This page has wandered
          <span className="block italic text-plum-soft">off the frame</span>
        </h1>
        <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-espresso/72">
          The piece you were looking for may have found its person. Explore the collection, or ask us
          to paint something new.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/dupattas" className="btn-primary">
            Explore dupattas
          </Link>
          <Link href="/custom" className="btn-ghost">
            Request custom painting
          </Link>
        </div>
      </div>
    </section>
  );
}
