function About() {
  return (
    <section id="about" className="about-section py-5">
      <div className="container py-5">
        {/* Section Heading */}
        <div className="text-center mb-5">
          <span className="section-label">GET TO KNOW ME</span>
          <h2 className="section-title mt-3">
            About <span className="text-purple">Me</span>
          </h2>
          <p className="section-subtitle">
            A little introduction about my journey and passion for technology.
          </p>
        </div>

        <div className="row align-items-center gy-5">
          {/* About Content */}
          <div className="col-lg-7">
            <h3 className="about-heading">
              Building solutions through code and continuous learning.
            </h3>

            <p className="about-text mt-4">
              Hello! I'm Sanket Anand, an Information Technology graduate
              passionate about software development and building practical web
              applications.
            </p>

            <p className="about-text">
              My technical interests include Java, Spring Boot, React, Angular,
              Python and database technologies such as MySQL, Oracle Database
              and MongoDB. I enjoy understanding how applications work, solving
              problems and developing solutions that are useful and reliable.
            </p>

            <p className="about-text">
              I believe in continuous learning and improving my technical
              abilities through hands-on projects, exploring new technologies
              and strengthening my software development fundamentals.
            </p>

            <div className="row mt-4 gy-3">
              <div className="col-sm-6">
                <div className="about-info">
                  <span className="info-label">Name</span>
                  <span className="info-value">Sanket Anand</span>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="about-info">
                  <span className="info-label">Degree</span>
                  <span className="info-value">
                    B.Tech - Information Technology
                  </span>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="about-info">
                  <span className="info-label">Graduation</span>
                  <span className="info-value">2023</span>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="about-info">
                  <span className="info-label">Location</span>
                  <span className="info-value">Pune, Maharashtra, India</span>
                </div>
              </div>
            </div>

            <a href="#contact" className="btn btn-purple px-4 py-3 mt-4">
              Let's Connect
            </a>
          </div>

          {/* Highlight Cards */}
          <div className="col-lg-5">
            <div className="about-cards">
              <div className="about-card">
                <div className="about-card-icon">🎓</div>
                <div>
                  <h5>Education</h5>
                  <p>
                    B.Tech in Information Technology from Oriental College of
                    Technology.
                  </p>
                </div>
              </div>

              <div className="about-card">
                <div className="about-card-icon">💻</div>
                <div>
                  <h5>Development</h5>
                  <p>
                    Interested in full-stack development using Java, Spring Boot
                    and modern frontend technologies.
                  </p>
                </div>
              </div>

              <div className="about-card">
                <div className="about-card-icon">🚀</div>
                <div>
                  <h5>Continuous Learning</h5>
                  <p>
                    Improving through practical projects, problem-solving and
                    exploring new technologies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
