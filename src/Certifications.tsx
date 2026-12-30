import { certifications } from "./profile";

export function Certifications() {
  return <details id="certifications">
    <summary>Certificates &amp; job simulations</summary>
    {certifications.map(c => <p key={c.image}><a href={c.image}>{c.title} · {c.issuer} ↗</a></p>)}
  </details>
}
