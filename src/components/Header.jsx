import { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data/portfolio";

const links = [
  ["About", "#about"], ["Projects", "#projects"], ["Skills", "#skills"],
  ["Experience", "#experience"], ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between gap-5">
        <a href="#home" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-sm font-bold text-white">MV.</span>
          <span><strong className="block font-display text-sm">{profile.name}</strong><small className="text-[10px] uppercase tracking-[.16em] text-muted">{profile.role}</small></span>
        </a>
        <nav className="hidden items-center gap-1 rounded-full bg-soft p-1 md:flex">
          {links.map(([label, href]) => <a key={href} href={href} className="rounded-full px-4 py-2 text-xs font-medium text-muted transition hover:bg-white hover:text-ink">{label}</a>)}
        </nav>
        <a href="#contact" className="hidden items-center gap-2 rounded-lg bg-ink px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-accent md:inline-flex">Get in touch <FiArrowUpRight /></a>
        <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="rounded-lg border border-line p-2 md:hidden">{open ? <FiX size={20}/> : <FiMenu size={20}/>}</button>
      </div>
      {open && <nav className="container-shell grid gap-1 border-t border-line py-4 md:hidden">{links.map(([label, href]) => <a onClick={() => setOpen(false)} key={href} href={href} className="rounded-lg px-3 py-3 text-sm hover:bg-soft">{label}</a>)}</nav>}
    </header>
  );
}
