import { useCallback, useState } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { SiGoogleplay, SiAppstore } from "react-icons/si";
import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import ProjectGallery from "./ProjectGallery";
import Lightbox from "./Lightbox";

function ProjectCard({ project, onOpen }) {
  return <article className="surface-card grid items-center gap-8 p-5 md:p-8 lg:grid-cols-2 lg:gap-10">
    <div className="min-w-0">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><span className="eyebrow">Project {project.number}</span><span className="rounded-full bg-soft px-3 py-1.5 text-[10px] font-medium text-muted">{project.category}</span></div>
      <h3 className="font-display text-3xl font-semibold tracking-tight">{project.name}</h3>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted">{project.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">{project.technologies.map(t=><span className="tag" key={t}>{t}</span>)}</div>
      <div className="mt-8 flex flex-wrap gap-2">
        <a href={project.links?.appStore || "#"} className="link-chip"><SiAppstore/> App Store</a>
        <a href={project.links?.googlePlay || "#"} className="link-chip"><SiGoogleplay/> Google Play</a>
        <a href={project.links?.github || "#"} className="link-chip"><FiGithub/> GitHub</a>
        <a href={project.links?.demo || "#"} className="link-chip">Case study <FiArrowUpRight/></a>
      </div>
    </div>
    <ProjectGallery project={project} onOpen={onOpen}/>
  </article>;
}

export default function Projects() {
  const [lightbox, setLightbox] = useState(null);
  const open = useCallback((item) => setLightbox(item), []);
  const close = useCallback(() => setLightbox(null), []);
  const move = useCallback((step) => setLightbox(current => {
    if (!current) return current;
    const count = current.project.images.length;
    return { ...current, index: (current.index + step + count) % count };
  }), []);

  return <section id="projects" className="section-pad">
    <div className="container-shell">
      <SectionHeading eyebrow="Selected work" title="Applications built to make a difference." description="A selection of mobile products, from early product thinking to polished experiences in the hands of real users."/>
      <div className="space-y-7">{projects.map(project=><ProjectCard key={project.id} project={project} onOpen={open}/>)}</div>
    </div>
    <Lightbox item={lightbox} onClose={close} onMove={move}/>
  </section>;
}
