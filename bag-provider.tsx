"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import type { BagItem, CatalogProduct } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { SITE } from "@/lib/constants";
import {
  addProductToBag,
  clearBag as clearStoredBag,
  getBagServerSnapshot,
  getBagSnapshot,
  removeProductFromBag,
  setBagQuantity,
  subscribeBag,
} from "@/lib/bag-store";

type BagContextValue = {
  items: BagItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  addItem: (product: CatalogProduct) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearBag: () => void;
  openBag: () => void;
  closeBag: () => void;
};

const BagContext = createContext<BagContextValue | null>(null);

export function useBag(): BagContextValue {
  const context = useContext(BagContext);
  if (!context) throw new Error("useBag must be used within BagProvider");
  return context;
}

export function BagProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribeBag, getBagSnapshot, getBagServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", province: "", note: "" });
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [reference, setReference] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const openBag = useCallback(() => {
    setCheckoutOpen(false);
    setIsOpen(true);
  }, []);

  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((product: CatalogProduct) => {
    addProductToBag({
      slug: product.slug,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      fabric: product.fabric,
    });
    setCheckoutOpen(false);
    setStatus("idle");
    setReference(null);
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((slug: string) => removeProductFromBag(slug), []);

  const updateQuantity = useCallback(
    (slug: string, quantity: number) => setBagQuantity(slug, quantity),
    [],
  );

  const clearBag = useCallback(() => clearStoredBag(), []);

  const count = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  const submitInquiry = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) return;
    setStatus("saving");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items }),
      });
      const payload = (await response.json()) as { ok?: boolean; reference?: string };
      if (!response.ok || !payload.ok) throw new Error("Request failed");
      setReference(payload.reference ?? null);
      setStatus("done");
      clearStoredBag();
      setCheckoutOpen(false);
    } catch {
      setStatus("error");
    }
  };

  const value: BagContextValue = {
    items,
    count,
    subtotal,
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearBag,
    openBag,
    closeBag,
  };

  return (
    <BagContext.Provider value={value}>
      {children}
      <div
        className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!isOpen}
      >
        <button
          type="button"
          tabIndex={isOpen ? 0 : -1}
          onClick={closeBag}
          aria-label="Close bag"
          className={`absolute inset-0 h-full w-full bg-plum/35 backdrop-blur-[2px] transition-opacity duration-500 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Your bag"
          className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-linen shadow-lift transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-start justify-between border-b border-plum/10 px-6 py-5">
            <div>
              <p className="eyebrow">Your selection</p>
              <h2 className="mt-1 font-display text-2xl text-plum">Atelier Bag</h2>
            </div>
            <button
              type="button"
              onClick={closeBag}
              aria-label="Close bag"
              className="grid h-9 w-9 place-items-center rounded-full border border-plum/15 text-plum transition hover:border-brass hover:bg-blush"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5">
            {status === "done" ? (
              <div className="rounded-2xl border border-brass/30 bg-blush/60 p-6 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-sage text-linen">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-2xl">Your order request is received</h3>
                <p className="mt-2 text-sm leading-relaxed text-espresso/75">
                  Thank you! We have received your order details. Our team will contact you on WhatsApp to confirm availability and delivery.
                </p>
                {reference ? (
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-brass">
                    Reference {reference}
                  </p>
                ) : null}
                <button type="button" onClick={closeBag} className="btn-ghost mt-5 w-full">
                  Continue browsing
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-blush text-plum">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
                  </svg>
                </span>
                <h3 className="font-display text-2xl text-plum">Nothing gathered yet</h3>
                <p className="max-w-xs text-sm leading-relaxed text-espresso/70">
                  Add your favourite hand-painted dupatta here. Choose website checkout or WhatsApp ordering.
                </p>
                <Link href="/dupattas" onClick={closeBag} className="btn-primary mt-2">
                  Explore dupattas
                </Link>
              </div>
            ) : (
              <ul className="space-y-5">
                {items.map((item) => (
                  <li key={item.slug} className="flex gap-4">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-blush">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg leading-tight text-plum">{item.name}</h3>
                          <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-muted">
                            {item.fabric}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.slug)}
                          className="text-[11px] uppercase tracking-[0.12em] text-muted underline decoration-brass/40 underline-offset-4 transition hover:text-plum"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-plum/15">
                          <button
                            type="button"
                            aria-label={`Decrease ${item.name}`}
                            onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                            className="grid h-7 w-7 place-items-center text-plum transition hover:text-brass"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-xs">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Increase ${item.name}`}
                            onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                            className="grid h-7 w-7 place-items-center text-plum transition hover:text-brass"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-sm text-plum">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {items.length > 0 ? (
            <div className="border-t border-plum/10 px-6 py-5">
              {!checkoutOpen ? (
                <>
                  <div className="flex items-center justify-between text-sm">
                    <span className="uppercase tracking-[0.16em] text-muted">Subtotal</span>
                    <span className="font-display text-2xl text-plum">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    No online payment required. Delivery all over Pakistan in 10–12 days.
                  </p>
                  <button type="button" onClick={() => setCheckoutOpen(true)} className="btn-primary mt-4 w-full">
                    Checkout
                  </button>
                </>
              ) : (
                <form onSubmit={submitInquiry} className="space-y-3">
                  <div>
                    <label className="label" htmlFor="bag-name">Customer name</label>
                    <input id="bag-name" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="field" placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="label" htmlFor="bag-phone">WhatsApp / phone number</label>
                    <input id="bag-phone" required value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className="field" placeholder="03XX XXXXXXX" />
                  </div>
                  <div>
                    <label className="label" htmlFor="bag-address">Complete delivery address</label>
                    <textarea id="bag-address" required rows={2} value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} className="field resize-none" placeholder="House, street, area" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><label className="label" htmlFor="bag-city">City</label><input id="bag-city" required value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} className="field" placeholder="City" /></div>
                    <div><label className="label" htmlFor="bag-province">Province</label><select id="bag-province" required value={form.province} onChange={(event) => setForm({ ...form, province: event.target.value })} className="field"><option value="">Select</option>{["Punjab","Sindh","Khyber Pakhtunkhwa","Balochistan","Islamabad Capital Territory","Gilgit-Baltistan","Azad Jammu & Kashmir"].map((p) => <option key={p}>{p}</option>)}</select></div>
                  </div>
                  <div>
                    <label className="label" htmlFor="bag-note">A note for the studio</label>
                    <textarea
                      id="bag-note"
                      rows={2}
                      value={form.note}
                      onChange={(event) => setForm({ ...form, note: event.target.value })}
                      className="field resize-none"
                      placeholder="Occasion, date, gifting…"
                    />
                  </div>
                  {status === "error" ? (
                    <p className="text-xs text-plum-soft">
                      We could not save the order online yet. Please use the WhatsApp order option below.
                    </p>
                  ) : null}
                  <a href={`${SITE.whatsapp}?text=${encodeURIComponent([`Assalam-o-Alaikum Rangreej! I want to place an order.`, `Name: ${form.name}`, `Phone: ${form.phone}`, `Address: ${form.address}, ${form.city}, ${form.province}`, ...items.map((item) => `${item.name} x ${item.quantity} — ${formatPrice(item.price * item.quantity)}`), `Total: ${formatPrice(subtotal)}`, `Note: ${form.note}`].join("\n"))}`} target="_blank" rel="noreferrer" className="btn-ghost w-full">Place order on WhatsApp instead</a>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setCheckoutOpen(false)} className="btn-ghost flex-1">
                      Back
                    </button>
                    <button type="submit" disabled={status === "saving"} className="btn-primary flex-1 disabled:opacity-60">
                      {status === "saving" ? "Placing…" : "Place website order"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : null}
        </aside>
      </div>
    </BagContext.Provider>
  );
}
