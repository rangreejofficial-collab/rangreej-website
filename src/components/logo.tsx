import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/constants";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center" aria-label={`${SITE.name} home`}>
      <Image src="/images/rangreej-logo.png" alt="Rangreej — Rang Boly Andaz Mehky" width={compact ? 170 : 210} height={90} priority className="h-auto w-[150px] sm:w-[190px]" />
    </Link>
  );
}
