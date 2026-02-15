import {
  Mail,
  Github,
  Linkedin,
  Phone,
  MapPin,
  FileText,
} from "lucide-react";
import { motion } from "motion/react";

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "puvinthar77@gmail.com",
      link: "mailto:puvinthar77@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9025085378",
      link: "tel:+919025085378",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Chennai, India",
      link: "#",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "LinkedIn Profile",
      link: "https://www.linkedin.com/in/puvinthar-stephen/",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "GitHub Profile",
      link: "https://github.com/Puvinthar",
    },
    {
      icon: FileText,
      label: "Portfolio",
      value: "Personal Portfolio",
      link: "https://portfolio.com",
    },
  ];

  const skills = {
    languages: [
      "Python (Advanced)",
      "SQL (PostgreSQL)",
      "PySpark",
      "R",
    ],
    aiml: [
      "PyTorch",
      "TensorFlow",
      "Hugging Face Transformers",
      "LLMs",
      "Fine-Tuning",
    ],
    ml: [
      "Scikit-learn",
      "Statistical Analysis",
      "Probability Theory",
      "Hyperparameter Tuning",
    ],
    cloud: [
      "Docker (Containerization)",
      "Google Cloud Platform (GCP)",
      "Git",
      "CI/CD Pipelines",
    ],
    data: [
      "ETL Tooling",
      "Power BI",
      "Tableau",
      "Pandas",
      "Streamlit",
      "Dash",
    ],
  };

  return (
    <section
      id="contact"
      className="py-20 px-4 bg-[#e8e4d9] border-t-8 border-black relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="border-8 border-black bg-black p-6 inline-block mb-6">
            <h2
              className="text-6xl md:text-7xl text-[#f5f1e8] tracking-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 900,
              }}
            >
              GET IN TOUCH
            </h2>
          </div>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px bg-black flex-1" />
            <p
              className="text-lg tracking-widest"
              style={{ fontFamily: "'Old Standard TT', serif" }}
            >
              LET'S BUILD SOMETHING AMAZING
            </p>
            <div className="h-px bg-black flex-1" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-4 border-black bg-white p-8"
          >
            <div className="border-b-4 border-black pb-4 mb-6">
              <h3
                className="text-3xl tracking-tight"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 900,
                }}
              >
                CONTACT INFORMATION
              </h3>
            </div>

            <div className="space-y-4">
              {contactInfo.map((contact, index) => (
                <motion.a
                  key={contact.label}
                  href={contact.link}
                  target={
                    contact.link.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    contact.link.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: 0.2 + index * 0.1,
                  }}
                  className="flex items-start gap-4 p-4 border-2 border-black hover:bg-black hover:text-white transition-all group"
                >
                  <div className="w-12 h-12 border-2 border-black bg-white group-hover:bg-black group-hover:border-white flex items-center justify-center shrink-0 transition-all">
                    <contact.icon
                      size={24}
                      strokeWidth={2}
                      className="text-black group-hover:text-white transition-all"
                    />
                  </div>
                  <div>
                    <div
                      className="text-sm tracking-wider mb-1"
                      style={{
                        fontFamily: "'Old Standard TT', serif",
                      }}
                    >
                      {contact.label}
                    </div>
                    <div
                      className="font-medium"
                      style={{
                        fontFamily:
                          "'Libre Baskerville', serif",
                      }}
                    >
                      {contact.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Skills Overview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-4 border-black bg-[#f5f1e8] p-8"
          >
            <div className="border-b-4 border-black pb-4 mb-6">
              <h3
                className="text-3xl tracking-tight"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 900,
                }}
              >
                TECHNICAL ARSENAL
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <h4
                  className="text-sm tracking-widest mb-2 border-b-2 border-black pb-1"
                  style={{
                    fontFamily: "'Old Standard TT', serif",
                  }}
                >
                  LANGUAGES & DATABASES
                </h4>
                <p
                  className="text-sm"
                  style={{
                    fontFamily: "'Libre Baskerville', serif",
                  }}
                >
                  {skills.languages.join(", ")}
                </p>
              </div>

              <div>
                <h4
                  className="text-sm tracking-widest mb-2 border-b-2 border-black pb-1"
                  style={{
                    fontFamily: "'Old Standard TT', serif",
                  }}
                >
                  AI & DEEP LEARNING
                </h4>
                <p
                  className="text-sm"
                  style={{
                    fontFamily: "'Libre Baskerville', serif",
                  }}
                >
                  {skills.aiml.join(", ")}
                </p>
              </div>

              <div>
                <h4
                  className="text-sm tracking-widest mb-2 border-b-2 border-black pb-1"
                  style={{
                    fontFamily: "'Old Standard TT', serif",
                  }}
                >
                  MACHINE LEARNING
                </h4>
                <p
                  className="text-sm"
                  style={{
                    fontFamily: "'Libre Baskerville', serif",
                  }}
                >
                  {skills.ml.join(", ")}
                </p>
              </div>

              <div>
                <h4
                  className="text-sm tracking-widest mb-2 border-b-2 border-black pb-1"
                  style={{
                    fontFamily: "'Old Standard TT', serif",
                  }}
                >
                  CLOUD & DEPLOYMENT
                </h4>
                <p
                  className="text-sm"
                  style={{
                    fontFamily: "'Libre Baskerville', serif",
                  }}
                >
                  {skills.cloud.join(", ")}
                </p>
              </div>

              <div>
                <h4
                  className="text-sm tracking-widest mb-2 border-b-2 border-black pb-1"
                  style={{
                    fontFamily: "'Old Standard TT', serif",
                  }}
                >
                  DATA ENGINEERING
                </h4>
                <p
                  className="text-sm"
                  style={{
                    fontFamily: "'Libre Baskerville', serif",
                  }}
                >
                  {skills.data.join(", ")}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-4 border-black bg-white p-8 text-center"
        >
          <h3
            className="text-3xl mb-4 tracking-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
            }}
          >
            OPEN FOR OPPORTUNITIES
          </h3>
          <p
            className="text-lg mb-6 max-w-2xl mx-auto"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            I'm actively seeking full-time opportunities in Data
            Science, AI/ML Engineering, and related fields.
            Let's connect and explore how we can work together!
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="mailto:puvinthar77@gmail.com"
              className="px-8 py-3 border-4 border-black bg-black text-white hover:bg-white hover:text-black transition-all text-xl"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
              }}
            >
              <Mail className="inline mr-2" size={20} />
              SEND EMAIL
            </a>
            <a
              href="tel:+919025085378"
              className="px-8 py-3 border-4 border-black bg-white text-black hover:bg-black hover:text-white transition-all text-xl"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
              }}
            >
              <Phone className="inline mr-2" size={20} />
              CALL NOW
            </a>
          </div>
        </motion.div>

        {/* Special Offer Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 border-4 border-black bg-red-700 text-white p-6 text-center"
        >
          <div
            className="text-sm tracking-[0.3em] mb-2"
            style={{ fontFamily: "'Old Standard TT', serif" }}
          >
            ★ AVAILABLE ★
          </div>
          <p
            className="text-2xl mb-2"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
            }}
          >
            Full-Time Roles • Internships • Freelance Projects
          </p>
          <p
            className="text-sm tracking-wider"
            style={{ fontFamily: "'Old Standard TT', serif" }}
          >
            IMMEDIATE START POSSIBLE
          </p>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center border-t-4 border-black pt-8 mt-12"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px bg-black flex-1" />
            <p
              className="text-sm tracking-[0.3em]"
              style={{ fontFamily: "'Old Standard TT', serif" }}
            >
              ANNAMALAI UNIVERSITY • CLASS OF 2026
            </p>
            <div className="h-px bg-black flex-1" />
          </div>
          <p
            className="text-sm mb-2"
            style={{ fontFamily: "'Libre Baskerville', serif" }}
          >
            © 2024 Puvinthar Stephen. All Rights Reserved.
          </p>
          <p
            className="text-xs tracking-widest"
            style={{ fontFamily: "'Old Standard TT', serif" }}
          >
            KANDHATHUR, CHENNAI - 600069, INDIA
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
