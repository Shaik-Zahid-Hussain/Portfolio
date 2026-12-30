import { Hero } from "./Introduction";
import { Experience } from "./Experience";
import { Projects } from "./Projects";
import { Education } from "./Education";
import { Contact } from "./Contact";

export default function App() {
  return <>
    <nav aria-label="Main">
      <a href="#about" className="mark">Zahid Hussain</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#experience">Internships</a>
      <a href="#education">Education</a>
      <a href="#contact">Contact</a>
    </nav>
    <main>
      <Hero/>
      <Projects/>
      <section id="skills">
        <h2>Technical skills</h2>
        <dl>
          <dt>Backend</dt><dd>Python, FastAPI, REST APIs, SQL, PostgreSQL, Redis</dd>
          <dt>Tools</dt><dd>Docker, Git, Linux</dd>
          <dt>Web</dt><dd>HTML, CSS, JavaScript</dd>
          <dt>Data engineering</dt><dd>PySpark, Databricks, ETL fundamentals</dd>
        </dl>
      </section>
      <Experience/>
      <Education/>
      <Contact/>
    </main>
    <footer>Shaik Zahid Hussain · India <a href="#about">Back to top ↑</a></footer>
  </>
}
