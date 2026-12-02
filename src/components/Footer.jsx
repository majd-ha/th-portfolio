import { FiArrowUpRight } from "react-icons/fi";
import { profile } from "../data/portfolio";

export default function Footer() {
  return <footer className="bg-ink px-5 pb-8 text-white"><div className="container-shell flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/50 sm:flex-row"><span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span><a href="#home" className="inline-flex items-center gap-2 hover:text-white">Back to top <FiArrowUpRight/></a></div></footer>;
}
