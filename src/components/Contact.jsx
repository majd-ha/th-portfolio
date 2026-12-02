import { useState } from "react";
import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi";
import { profile } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [sent,setSent] = useState(false);
  const [form,setForm] = useState({name:"",email:"",message:""});
  const update = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <section id="contact" className="section-pad bg-ink text-white"><div className="container-shell">
    <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div><SectionHeading eyebrow="Start a conversation" title="Have a mobile product in mind?" description="Tell me a little about your idea, your team or the challenge you are solving. I would love to hear about it." light/></div>
      <div className="rounded-2xl bg-white p-6 text-ink sm:p-8">
        <form onSubmit={submit} className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="form-label">Name<input required name="name" value={form.name} onChange={update} className="form-input" placeholder="Your name"/></label>
            <label className="form-label">Email<input required type="email" name="email" value={form.email} onChange={update} className="form-input" placeholder="you@example.com"/></label>
          </div>
          <label className="form-label">Project details<textarea required rows="5" name="message" value={form.message} onChange={update} className="form-input resize-y" placeholder="Tell me about your project..."/></label>
          <button className="btn-primary w-fit" type="submit">Send inquiry <FiArrowUpRight/></button>
          {sent && <p className="text-xs text-green-700">Your email app should open with the message ready to send.</p>}
        </form>
      </div>
    </div>
    <div className="mt-14 flex flex-wrap gap-6 border-t border-white/15 pt-7 text-sm text-white/70"><a className="inline-flex items-center gap-2 hover:text-white" href={`mailto:${profile.email}`}><FiMail/>{profile.email}</a><span className="inline-flex items-center gap-2"><FiMapPin/>{profile.location}</span></div>
  </div></section>;
}
