const projects = [
  {
    name: "HeyCatLabs",
    description: "A collection of developer tools and experiments.",
  },
  {
    name: "Open Source",
    description: "Projects, infrastructure, and research built in public.",
  },
];

export default function Projects() {
  return (
    <section>
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((project) => (
          <article key={project.name} className="card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
