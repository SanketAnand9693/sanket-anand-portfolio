const educationDetails = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Information Technology",
    institution: "Oriental College of Technology",
    location: "Bhopal, Madhya Pradesh",
    year: "2023",
    score: "CGPA: 8.1 / 10",
    icon: "🎓",
  },
  {
    degree: "Higher Secondary Education",
    field: "Class XII",
    institution: "Your School / College Name",
    location: "Your City",
    year: "Year of Completion",
    score: "Percentage: Add Your Score",
    icon: "📚",
  },
  {
    degree: "Secondary Education",
    field: "Class X",
    institution: "Your School Name",
    location: "Your City",
    year: "Year of Completion",
    score: "Percentage: Add Your Score",
    icon: "🏫",
  },
];

function Education() {
  return (
    <section id="education" className="education-section py-5">
      <div className="container py-5">
        {/* Section Heading */}
        <div className="text-center mb-5">
          <span className="section-label">MY ACADEMIC BACKGROUND</span>

          <h2 className="section-title mt-3">
            My <span className="text-purple">Education</span>
          </h2>

          <p className="section-subtitle">
            My academic journey and educational qualifications.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="education-timeline">
          {educationDetails.map((education, index) => (
            <div className="education-item" key={index}>
              <div className="education-marker">{education.icon}</div>

              <div className="education-card">
                <div className="education-year">{education.year}</div>

                <h3>{education.degree}</h3>

                <h5>{education.field}</h5>

                <p className="education-institution">{education.institution}</p>

                <p className="education-location">{education.location}</p>

                <span className="education-score">{education.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
