import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function Brush(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M17 3l4 4-9.5 9.5-4-4L17 3Z" />
      <path d="M7.5 12.5c-1.8 1.8-1.2 4.2-3.5 6 2.8.8 6 .2 7-1.6" />
    </svg>
  );
}

export function Leaf(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20c0-8 5-14 16-15 0 11-5 16-12 16H4Z" />
      <path d="M9 15c2-3 5-5 8-6" />
    </svg>
  );
}

export function Droplet(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3s6 6.3 6 10.5A6 6 0 0 1 6 13.5C6 9.3 12 3 12 3Z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  );
}

export function Sparkle(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
    </svg>
  );
}

export function Flame(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3c3 4 5 6.2 5 9a5 5 0 0 1-10 0c0-1.6.8-3 2-4.4.4 1.4 1 2.2 2 2.4-.6-2.6-.4-5 1-7Z" />
    </svg>
  );
}

export function Needle(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20 20 4M14 4h6v6" />
      <path d="M4 20l3-1-2-2-1 3Z" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3h3l1.5 4L8.8 8.8a12 12 0 0 0 6.4 6.4l1.8-1.7L21 15v3a3 3 0 0 1-3.3 3A16 16 0 0 1 3 6.3 3 3 0 0 1 6 3Z" />
    </svg>
  );
}

export function MapPin(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function Instagram(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function Pinterest(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 20l2.3-7.4M10.6 13.4c.6 1 1.4 1.4 2.4 1.4 2 0 3.4-1.8 3.4-4 0-2.4-1.8-4-4.2-4C9.6 6.8 8 8.6 8 10.6c0 1 .4 1.8 1 2.2" />
    </svg>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 11.5A8.5 8.5 0 0 1 7 19l-3.5 1L4.6 16A8.5 8.5 0 1 1 20 11.5Z" />
      <path d="M9 9c0 3 2 5 5 5" />
    </svg>
  );
}

export function Bag(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  );
}
