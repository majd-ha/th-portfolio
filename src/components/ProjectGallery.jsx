import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from "react-icons/fi";

export default function ProjectGallery({ project, onOpen }) {
  const [active, setActive] = useState(0);
  const images = project.images || [];
  const move = (step) => setActive(current => (current + step + images.length) % images.length);

  useEffect(() => { setActive(0); }, [project.id]);

  if (!images.length) return <div className="aspect-[4/3] rounded-2xl bg-soft" />;
  const current = images[active];

  return (
    <div className="min-w-0">
      <div className="group relative overflow-hidden rounded-2xl bg-[#eeedf2]">
        <button type="button" onClick={() => onOpen({ project, index: active })} className="block w-full text-left" aria-label={`Open ${project.name} screenshot ${active + 1}`}>
          <img src={current.src} alt={current.alt || `${project.name} screenshot ${active + 1}`} className="gallery-image aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.025]" />
        </button>
        <div className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[10px] text-white backdrop-blur">{String(active + 1).padStart(2,"0")} / {String(images.length).padStart(2,"0")}</div>
        <button onClick={() => onOpen({ project, index: active })} aria-label="Expand gallery" className="absolute right-3 top-3 rounded-full bg-white/90 p-2.5 text-ink shadow transition hover:bg-white"><FiMaximize2/></button>
        {images.length > 1 && <>
          <button onClick={() => move(-1)} aria-label="Previous screenshot" className="gallery-arrow left-3"><FiChevronLeft size={20}/></button>
          <button onClick={() => move(1)} aria-label="Next screenshot" className="gallery-arrow right-3"><FiChevronRight size={20}/></button>
        </>}
      </div>
      {images.length > 1 && <div className="mt-3 flex items-center gap-2">
        {images.map((img,i)=><button key={`${project.id}-${i}`} onClick={()=>setActive(i)} aria-label={`Show screenshot ${i+1}`} aria-pressed={active===i} className={`h-14 flex-1 overflow-hidden rounded-lg border-2 transition ${active===i ? "border-amber-700 opacity-100" : "border-transparent opacity-55 hover:opacity-100"}`}><img src={img.src} alt="" className="h-full w-full object-cover"/></button>)}
      </div>}
    </div>
  );
}
