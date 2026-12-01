import type { ReactNode } from "react";

export interface HeaderLinkProps {
  href: string;
  icon: ReactNode;
  label: string;
  style?: "desktop" | "mobile";
}

export default function HeaderLink(props: HeaderLinkProps) {
  return (
    <a
      href={props.href}
      className={`relative focus-visible:z-10 truncate flex justify-between gap-base px-base py-tight transition-colors focus-visible:text-tertiary items-center ${props.style === "desktop" ? "bg-primary sm:text-lead text-body" : "text-lead"}`}
    >
      {props.icon}
      <span>{props.label}</span>
    </a>
  );
}
