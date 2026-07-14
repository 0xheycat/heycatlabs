import projects from '@/data/projects';

export default function ProjectGrid() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.name}>
          <span className="project-index">{project.status}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </article>
      ))}
    </div>
  );
}
