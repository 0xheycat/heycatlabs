import projects from "@/data/projects";

export default function ProjectGrid() {
  return <div>{projects.map((project) => <article key={project.name}>{project.name}</article>)}</div>;
}
