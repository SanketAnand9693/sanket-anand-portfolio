function Hero() {
  return (
    <section id="home" className="hero-section d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center gy-5">
          {/* Introduction */}
          <div className="col-lg-7">
            <span className="hero-label">HELLO, WELCOME TO MY PORTFOLIO</span>

            <h1 className="display-3 fw-bold text-white mt-4">
              Hi, I'm <span className="text-purple">Sanket Anand</span>
            </h1>

            <h2 className="text-light mt-3">Java Full Stack Developer</h2>

            <p className="hero-description mt-4">
              I enjoy building web applications using Java, Python, Spring Boot,
              React, Angular and SQL. I'm passionate about problem-solving,
              software development and exploring new technologies.
            </p>

            <div className="d-flex flex-wrap gap-3 mt-4">
              <a href="#projects" className="btn btn-purple px-4 py-3">
                Explore My Work
              </a>

              <a
                href="/resume/Sanket-Anand-Resume.pdf"
                download
                className="btn btn-outline-light px-4 py-3"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Visual */}
          <div className="col-lg-5">
            <div className="hero-visual mx-auto">
              <div className="hero-avatar">
                <img
                  src="../../public/images/sanket.jpg"
                  className="hero-avatar"
                  alt=""
                />
              </div>

              <span className="floating-tag tag-java">Java</span>
              <span className="floating-tag tag-react">React</span>
              <span className="floating-tag tag-spring">Spring Boot</span>
              <span className="floating-tag tag-oracle">Oracle DB</span>
              <span className="floating-tag tag-python">Python</span>
              <span className="floating-tag tag-mongodb">MongoDB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
