import { internships } from "./profile";

export function Experience() {
  return <section id="experience">
    <h2>Internships</h2>
    {internships.map(([company,role,date,description]) =>
      <article key={company}>
        <strong>{date}</strong>
        <div><h3>{company}</h3><strong>{role}</strong><p>{description}</p></div>
      </article>)}
  </section>
}
