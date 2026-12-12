const skillCategories = [
  {
    title: "Programming Languages",
    icon: "💻",
    skills: ["Java", "Python", "JavaScript", "SQL", "C++"],
  },
  {
    title: "Frontend Development",
    icon: "🎨",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Angular", "Bootstrap"],
  },
  {
    title: "Backend Development",
    icon: "⚙️",
    skills: [
      "Core Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Hibernate",
      "JSP",
      "Servlets",
      "REST APIs",
    ],
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: ["MySQL", "Oracle Database", "MongoDB"],
  },
  {
    title: "Testing & API Tools",
    icon: "🧪",
    skills: ["Selenium", "TestNG", "JUnit", "Postman", "Manual Testing"],
  },
  {
    title: "Development Tools",
    icon: "🛠️",
    skills: ["Git", "GitHub", "VS Code", "Eclipse", "IntelliJ IDEA"],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section py-5">
      <div className="container py-5">
        {/* Section Heading */}
        <div className="text-center mb-5">
          <span className="section-label">MY TECHNICAL EXPERTISE</span>

          <h2 className="section-title mt-3">
            My <span className="text-purple">Skills</span>
          </h2>

          <p className="section-subtitle">
            Technologies and tools I use to build, develop and test software
            applications.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="row g-4">
          {skillCategories.map((category, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="skill-card h-100">
                <div className="skill-card-heading">
                  <span className="skill-icon">{category.icon}</span>
                  <h4>{category.title}</h4>
                </div>

                <div className="skill-list">
                  {category.skills.map((skill) => (
                    <span className="skill-badge" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
