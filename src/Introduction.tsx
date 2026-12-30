import { personalInfo as me } from "./profile";
import resume from "./Shaik-Zahid-Hussain-Resume.pdf?url";
import { Download, MapPin, GraduationCap } from "lucide-react";

export function Hero() {
  return <header id="about">
    <div className="identity">
      <small>Hi, I’m</small>
      <h1>{me.name}</h1>
      <h2>Python backend developer</h2>
      <p>I’m a 2026 computer science graduate looking for my first software engineering role. I build REST APIs with FastAPI, PostgreSQL and Redis.</p>
      <p>My recent projects explore how to search documents and how to keep simultaneous requests within an API’s usage limits.</p>
      <div className="actions">
        <a className="button" href="#projects">View projects</a>
        <a className="outlineLink" href={resume} download="Shaik-Zahid-Hussain-Resume.pdf">Résumé <Download size={16}/></a>
        <a href={me.github}>GitHub</a>
        <a href={me.linkedin}>LinkedIn</a>
      </div>
    </div>
    <figure>
      <img width="272" height="320" src="/WhatsApp Image 2026-03-10 at 4.08.45 PM.jpeg" alt="Shaik Zahid Hussain"/>
      <figcaption>
        <span><MapPin size={16}/> India</span>
        <span><GraduationCap size={16}/> B.Tech in CSE · 2026</span>
      </figcaption>
    </figure>
  </header>
}
