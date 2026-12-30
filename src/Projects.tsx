import { projects, personalInfo } from "./profile";

export function Projects() {
  const [lead, ...others] = projects;
  const root = personalInfo.github + "/";
  const source = root + lead.repo;
  return <section id="projects">
    <div className="sectionTitle">
      <h2>Selected projects</h2>
      <a href={personalInfo.github+"?tab=repositories"}>All repositories ↗</a>
    </div>
    <article className="lead">
      <div>
        <small>01 / Backend</small>
        <h3>{lead.title}</h3>
        <p>Ask a question about an uploaded document. The API combines keyword matches from PostgreSQL with semantic matches from pgvector to retrieve passages for the answer.</p>
        <strong>{lead.stack}</strong>
        <a href={source}>View source on GitHub ↗</a>
      </div>
      <aside aria-label="Local benchmark">
        <small>POST /api/v1/query</small>
        <p><b>304</b> requests/sec</p>
        <div>200 concurrent users · 0 failures</div>
        <p>Local load test · 30 seconds in Docker with a warm cache and test providers.</p>
        <a href={source+"#measured-benchmark-local-docker"}>See test results ↗</a>
      </aside>
    </article>
    <div className="pair">
      {others.map((p,i) => <article key={p.repo}>
        <small>0{i+2} / {i ? "Data engineering" : "Backend"}</small>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <strong>{p.stack}</strong>
        <a href={root+p.repo} aria-label={p.title+" on GitHub"}>GitHub ↗</a>
        <details><summary>How it works</summary><p>{p.detail}</p></details>
      </article>)}
    </div>
  </section>
}
