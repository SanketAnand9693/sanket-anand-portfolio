import { useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.send("service_6apwcdc", "template_aq3g9mb", formData, {
        publicKey: "oEymQvsTa6-huEsY8",
      });

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);

      setStatus({
        type: "danger",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-subtitle">GET IN TOUCH</span>
          <h2 className="section-title">
            Contact <span>Me</span>
          </h2>
          <p className="contact-intro">
            Have a question, opportunity, or project in mind? Feel free to reach
            out. I'd love to hear from you.
          </p>
        </div>

        <div className="row g-4">
          {/* CONTACT INFORMATION */}
          <div className="col-lg-5">
            <div className="contact-info-card h-100">
              <h3>Let's Connect</h3>

              <p className="contact-intro">
                I'm always interested in connecting with developers, recruiters,
                and people working on exciting projects.
              </p>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <span class="bi bi-envelope">📩</span>
                </div>
                <div>
                  <span>Email</span>
                  <p>sanketanand2000@gmail.com</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <span class="bi bi-envelope">📍</span>
                </div>
                <div>
                  <span>Location</span>
                  <p>Pune, Maharashtra, India</p>
                </div>
              </div>

              <div className="contact-socials">
                <a
                  href="https://github.com/SanketAnand9693"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-github me-2"></i>
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/sanket-anand0202/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-linkedin me-2"></i>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="col-lg-7">
            <div className="contact-form-card">
              <h3>Send Me a Message</h3>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    name="from_name"
                    className="form-control contact-input"
                    placeholder="Enter your name"
                    value={formData.from_name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Your Email</label>
                  <input
                    type="email"
                    name="from_email"
                    className="form-control contact-input"
                    placeholder="Enter your email"
                    value={formData.from_email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    className="form-control contact-input"
                    placeholder="Enter subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    className="form-control contact-input"
                    rows="5"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn contact-submit-btn"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Message"}
                  <i className="bi bi-send ms-2"></i>
                </button>

                {status.message && (
                  <div className={`alert alert-${status.type} mt-3 mb-0`}>
                    {status.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
