import { personalInfo as me } from "./profile";

export function Contact() {
  function compose(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = String(fields.get("subject") || "Portfolio contact");
    const body = `${fields.get("name")} <${fields.get("email")}>\n\n${fields.get("message")}`;
    window.location.href = `mailto:${me.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return <section id="contact">
    <h2>Get in touch</h2>
    <p>I’m looking for entry-level software engineering roles in India. I’m also open to data engineering opportunities.</p>
    <div className="actions">
      <a href={"mailto:"+me.email}>{me.email}</a>
      <a href={me.linkedin}>LinkedIn ↗</a>
      <a href={me.github}>GitHub ↗</a>
    </div>
    <details>
      <summary>Write a message</summary>
      <form onSubmit={compose}>
        <label>Name<input required name="name" autoComplete="name"/></label>
        <label>Email<input required type="email" name="email" autoComplete="email"/></label>
        <label>Subject (optional)<input name="subject"/></label>
        <label>Message<textarea name="message" required rows={4}/></label>
        <button className="button">Continue in email app →</button>
      </form>
    </details>
  </section>
}
