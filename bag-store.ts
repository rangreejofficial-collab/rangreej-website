import type { BagItem } from "@/lib/types";

const STORAGE_KEY = "rangreej-bag-v1";
const EMPTY: BagItem[] = [];

let items: BagItem[] = [];
let loaded = false;
const listeners = new Set<() => void>();

function isBagItem(value: unknown): value is BagItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    typeof item.imageUrl === "string" &&
    typeof item.fabric === "string" &&
    typeof item.quantity === "number"
  );
}

function load(): void {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      items = parsed.filter(isBagItem).map((item) => ({
        ...item,
        quantity: Math.min(9, Math.max(1, Math.round(item.quantity))),
      }));
    }
  } catch {
    items = [];
  }
}

function persist(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // storage may be unavailable (private mode); bag still works in-session
  }
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

export function subscribeBag(listener: () => void): () => void {
  load();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getBagSnapshot(): BagItem[] {
  load();
  return items.length === 0 ? EMPTY : items;
}

export function getBagServerSnapshot(): BagItem[] {
  return EMPTY;
}

export function writeBag(next: BagItem[]): void {
  items = next;
  loaded = true;
  persist();
  emit();
}

export function addProductToBag(item: Omit<BagItem, "quantity">): void {
  const current = getBagSnapshot();
  const existing = current.find((entry) => entry.slug === item.slug);
  writeBag(
    existing
      ? current.map((entry) =>
          entry.slug === item.slug
            ? { ...entry, quantity: Math.min(entry.quantity + 1, 9) }
            : entry,
        )
      : [...current, { ...item, quantity: 1 }],
  );
}

export function removeProductFromBag(slug: string): void {
  writeBag(getBagSnapshot().filter((item) => item.slug !== slug));
}

export function setBagQuantity(slug: string, quantity: number): void {
  const current = getBagSnapshot();
  writeBag(
    quantity <= 0
      ? current.filter((item) => item.slug !== slug)
      : current.map((item) =>
          item.slug === slug ? { ...item, quantity: Math.min(quantity, 9) } : item,
        ),
  );
}

export function clearBag(): void {
  writeBag(EMPTY);
}
