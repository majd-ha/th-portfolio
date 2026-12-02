import { FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { experience } from "../data/portfolio";

export default function Experience() {
  return <section id="experience" className="section-pad"><div className="container-shell">
    <SectionHeading eyebrow="Career milestones" title="Leadership & engineering track" description="A path shaped by product delivery, technical ownership and continuous learning."/>
    <div className="relative ml-2 border-l border-line pl-8 md:ml-8 md:pl-12">{experience.map((item,i)=><article key={item.role} className="relative pb-10 last:pb-0"><span className="absolute -left-[38px] top-1 h-3 w-3 rounded-full border-[3px] border-amber-700 bg-white md:-left-[54px]"/><p className="font-mono text-[10px] uppercase tracking-widest text-amber-800">{item.period}</p><div className="mt-2 flex flex-wrap items-center gap-3"><h3 className="font-display text-xl font-semibold">{item.role}</h3><span className="text-muted">· {item.company}</span></div><p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{item.description}</p></article>)}</div>
  </div></section>;
}
