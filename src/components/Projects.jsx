const projects = [
  {
    title: "Transport Management System",
    category: "Full Stack Web Application",
    description:
      "A web-based transport management application designed to manage students, vehicles, drivers, routes and transportation records.",
    technologies: [
      "Java",
      "JSP",
      "Servlets",
      "MySQL",
      "JavaScript",
      "Bootstrap",
    ],
    github: "",
    demo: "",
    number: "01",
  },
  {
    title: "Expense Tracker",
    category: "Full Stack Web Application",
    description:
      "An expense tracking application that helps users record, organize and monitor their daily expenses through an interactive interface.",
    technologies: ["Java", "Spring Boot", "Angular", "REST APIs", "MySQL"],
    github: "",
    demo: "",
    number: "02",
  },
  {
    title: "Watchlist Application",
    category: "Backend & Web Application",
    description:
      "A movie watchlist application that allows users to explore and manage movies by integrating external movie data through an API.",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "MySQL",
      "Thymeleaf",
      "REST API",
    ],
    github: "",
    demo: "",
    number: "03",
  },
  {
    title: "Hostel Management System",
    category: "Web Application",
    description:
      "A management application designed to organize hostel-related information and simplify routine administrative operations.",
    technologies: ["Java", "JSP", "Servlets", "MySQL", "Bootstrap"],
    github: "",
    demo: "",
    number: "04",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section py-5">
      <div className="container py-5">
        {/* Section Heading */}
        <div className="text-center mb-5">
          <span className="section-label">MY RECENT WORK</span>

          <h2 className="section-title mt-3">
            Featured <span className="text-purple">Projects</span>
          </h2>

          <p className="section-subtitle">
            Some applications I've worked on while exploring software
            development and solving practical problems.
          </p>
        </div>

        {/* Project Cards */}
        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-md-6" key={project.number}>
              <div className="project-card h-100">
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>

                <p className="project-description">{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span className="project-tech" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-links mt-4">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <i className="bi bi-github"></i> GitHub
                    </a>
                  ) : (
                    <span className="project-link disabled-link">
                      GitHub link pending
                    </span>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link demo-link"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
