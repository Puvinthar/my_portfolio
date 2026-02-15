import { Briefcase, Code, TrendingUp, Award } from 'lucide-react';
import { motion } from 'motion/react';

export function Research() {
  const experiences = [
    {
      icon: Briefcase,
      role: 'DevOps Intern',
      company: 'Postiefs',
      location: 'Chennai',
      period: 'June 2025 - July 2025',
      achievements: [
        'Streamlined software delivery by implementing CI/CD pipelines and containerizing applications with Docker',
        'Managed cloud environments and Git version control for collaborative technical projects'
      ],
      tags: ['Docker', 'CI/CD', 'Cloud', 'Git']
    },
    {
      icon: Code,
      role: 'AI Engineer Intern',
      company: 'NullClass',
      location: 'Chennai (Remote)',
      period: 'Jan 2025 - Feb 2025',
      achievements: [
        'Engineered an end-to-end medical chatbot using LLaMA3 and Ollama, implementing RAG (Retrieval-Augmented Generation) to improve response relevance by 40%',
        'Managed the full lifecycle from model selection to integrating a responsive web UI using Python and NLP libraries'
      ],
      tags: ['LLaMA3', 'Ollama', 'RAG', 'Python', 'NLP']
    },
    {
      icon: TrendingUp,
      role: 'Data Science Intern',
      company: 'Codsoft',
      location: 'Chennai (Remote)',
      period: 'Jul 2024 - Aug 2024',
      achievements: [
        'Developed a Fraud Detection System that reduced false positives by 25%, applying classification techniques highly relevant to fintech lending and UPI operations',
        'Automated data pipelines to process over 1M data points for sentiment analysis, achieving 90% accuracy and optimizing data processing time'
      ],
      tags: ['ML', 'Classification', 'Data Pipeline', 'Python']
    },
  ];

  const leadership = [
    {
      title: 'General Secretary',
      organization: 'Computer Society of India (CSI), Annamalai University',
      description: 'Spearheaded the departmental chapter to foster a culture of technical excellence',
      period: 'Annamalai Nagar'
    },
    {
      title: 'Cross-Functional Coordinator',
      organization: 'Leadership Program',
      description: 'Collaborated with diverse teams across departments to curate high-quality events for over 500 attendees',
      period: 'University-wide'
    },
    {
      title: 'Project Management',
      organization: 'Technical Events',
      description: 'Successfully managed end-to-end execution of department-wide technical events',
      period: 'Multiple Events'
    }
  ];

  const teaching = [
    {
      title: 'Lead Instructor - Advanced NLP & GenAI Workshop (CSI)',
      description: 'Designed and delivered comprehensive curriculum on Generative AI and RAG systems for 50+ participants'
    },
    {
      title: 'Technical Mentor - Python Programming (TechClub)',
      description: 'Facilitated hands-on training sessions focusing on Python practices and data science workflows'
    }
  ];

  return (
    <section id="research" className="py-20 px-4 bg-[#f5f1e8] border-t-8 border-black relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="border-y-4 border-black py-2 mb-4 bg-black">
            <div className="text-sm tracking-[0.3em] text-white" style={{ fontFamily: "'Old Standard TT', serif" }}>
              ★ ★ ★ PROFESSIONAL JOURNEY ★ ★ ★
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl mb-4 tracking-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>
            EXPERIENCE
          </h2>
          <div className="w-24 md:w-32 h-1 bg-black mx-auto mb-4 md:mb-6" />
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: "'Libre Baskerville', serif" }}>
            Building innovative AI solutions and leading technical initiatives across organizations
          </p>
        </motion.div>

        {/* Work Experience */}
        <div className="space-y-6 mb-12">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.role}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="border-4 border-black bg-[#e8e4d9] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Icon */}
                  <div className="shrink-0">
                    <div className="w-20 h-20 border-4 border-black bg-black flex items-center justify-center">
                      <exp.icon size={40} className="text-white" strokeWidth={2} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="text-3xl tracking-tight border-b-2 border-black pb-1 inline-block" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                          {exp.role.toUpperCase()}
                        </h3>
                        <p className="text-xl mt-2 italic" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                          {exp.company}
                        </p>
                        <p className="text-sm text-gray-600" style={{ fontFamily: "'Old Standard TT', serif" }}>
                          {exp.location}
                        </p>
                      </div>
                      <div className="border-2 border-black bg-white px-4 py-2">
                        <div className="text-sm tracking-wider whitespace-nowrap" style={{ fontFamily: "'Old Standard TT', serif" }}>
                          {exp.period}
                        </div>
                      </div>
                    </div>

                    <div className="mb-4 border-l-4 border-black pl-4">
                      {exp.achievements.map((achievement, i) => (
                        <p key={i} className="mb-2 leading-relaxed" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                          • {achievement}
                        </p>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 border-2 border-black bg-white text-sm" style={{ fontFamily: "'Old Standard TT', serif" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Leadership Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-8 border-black bg-white p-8 mb-8"
        >
          <div className="border-b-4 border-black pb-4 mb-6 flex items-center gap-4">
            <div className="w-16 h-16 border-4 border-black bg-red-700 flex items-center justify-center">
              <Award size={32} className="text-white" strokeWidth={2} />
            </div>
            <h3 className="text-4xl tracking-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>
              LEADERSHIP & CAMPUS INVOLVEMENT
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {leadership.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="border-4 border-black bg-[#f5f1e8] p-4"
              >
                <h4 className="text-lg mb-2 border-b-2 border-black pb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                  {item.title}
                </h4>
                <p className="text-sm mb-2 italic" style={{ fontFamily: "'Old Standard TT', serif" }}>
                  {item.organization}
                </p>
                <p className="text-sm leading-relaxed" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Teaching Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="border-4 border-black bg-[#e8e4d9] p-6"
        >
          <div className="border-b-2 border-black pb-3 mb-4">
            <h3 className="text-3xl tracking-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}>
              WORKSHOPS & TEACHING
            </h3>
          </div>
          <div className="space-y-4">
            {teaching.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="border-l-4 border-black pl-4 bg-white p-4"
              >
                <h4 className="text-xl mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                  {item.title}
                </h4>
                <p style={{ fontFamily: "'Libre Baskerville', serif" }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 border-4 border-black bg-black text-white p-6 text-center"
        >
          <div className="text-sm tracking-[0.3em] mb-2" style={{ fontFamily: "'Old Standard TT', serif" }}>
            ★ OPEN TO OPPORTUNITIES ★
          </div>
          <p className="text-2xl mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            Available for Full-Time Roles Starting July 2026
          </p>
          <p className="text-sm tracking-wider" style={{ fontFamily: "'Old Standard TT', serif" }}>
            COLLABORATION & INTERNSHIP OPPORTUNITIES WELCOME
          </p>
        </motion.div>
      </div>
    </section>
  );
}
