import { FiArrowDown, FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import { profile, stats } from "../data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="section-pad pt-32">
      <div className="container-shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-soft px-4 py-2 text-xs text-muted"><span className="h-2 w-2 rounded-full bg-amber-600"/>{profile.role} · Cross-platform & Native</div>
            <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.13] tracking-[-.045em] sm:text-5xl lg:text-[60px]">Engineering fluid, intuitive mobile experiences.</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-muted">{profile.name} — {profile.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">View featured projects <FiArrowDown /></a>
              <a href="#contact" className="btn-secondary">Get in touch <FiArrowUpRight /></a>
            </div>
            <div className="mt-12">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[.18em] text-muted">Core engine toolchain</p>
              <div className="flex flex-wrap gap-2">{["Flutter","React Native","Swift / SwiftUI","Kotlin","Dart","Firebase","GraphQL","Jetpack Compose"].map(x=><span key={x} className="tag">{x}</span>)}</div>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[430px]">
            <div className="absolute -inset-5 rounded-[40%] bg-amber-100/70 blur-3xl"/>
            <div className="relative overflow-hidden rounded-3xl bg-soft shadow-xl">
              <img src={profile.portrait} alt={`${profile.name} portrait`} className="h-[480px] w-full object-cover object-top"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"/>
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-white/50 bg-white/90 p-4 backdrop-blur">
                <div><p className="font-display font-semibold">{profile.name}</p><p className="mt-1 text-xs text-muted">Mobile Application Engineer</p></div>
                <FiCheckCircle className="text-xl text-amber-700"/>
              </div>
            </div>
            <div className="absolute -bottom-7 -left-7 hidden rounded-2xl border border-line bg-white p-4 shadow-lg sm:block"><p className="font-mono text-[10px] uppercase tracking-widest text-muted">Engineering focus</p><p className="mt-1 text-sm font-semibold">Performance · Craft · Scale</p></div>
          </div>
        </div>
        <div className="mt-24 grid grid-cols-2 gap-3 md:grid-cols-4">{stats.map(s=><div key={s.label} className="rounded-2xl bg-soft p-5"><p className="font-display text-3xl font-semibold tracking-tight">{s.value}</p><p className="mt-2 text-xs text-muted">{s.label}</p></div>)}</div>
      </div>
    </section>
  );
}
