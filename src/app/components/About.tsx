import { Code2, Database, Cloud, Settings, PieChart } from 'lucide-react';
import { motion } from 'motion/react';

export function About() {
  const skills = [
    {
      icon: Database,
      title: 'Languages & Databases',
      description: 'Core proficiency in Python and SQL (PostgreSQL), with experience in R and PySpark for big data processing.',
      tags: ['Python', 'SQL', 'PostgreSQL', 'PySpark', 'R']
    },
    {
      icon: Settings,
      title: 'Data Engineering',
      description: 'Designing scalable ETL pipelines and data architectures using Snowflake and Pandas for high-performance and real-time analytics.',
      tags: ['Snowflake', 'ETL', 'Pandas', 'Big Data']
    },
    {
      icon: Code2,
      title: 'AI & Machine Learning',
      description: 'Building advanced AI models with PyTorch and TensorFlow, specializing in LLM fine-tuning and RAG architectures.',
      tags: ['PyTorch', 'TensorFlow', 'LLMs', 'RAG', 'Scikit-learn']
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      description: 'Deploying containerized applications on GCP and AWS, streamlining development workflows with Docker and CI/CD pipelines.',
      tags: ['Docker', 'AWS', 'GCP', 'CI/CD', 'Git']
    },
    {
      icon: PieChart,
      title: 'Data Visualization',
      description: 'Creating interactive dashboards and web applications using Power BI, Tableau, and Streamlit to drive data-informed decisions.',
      tags: ['Power BI', 'Tableau', 'Streamlit', 'Dashboards']
    }
  ];

  const education = {
    degree: 'Bachelor of Engineering',
    specialization: 'Computer Science and Engineering (Data Science)',
    university: 'Annamalai University',
    period: 'January 2022 - July 2026 (Expected)',
    cgpa: '8.3/10'
  };

  const certifications = [
    'Professional AI Engineer - IBM',
    'Neural Network 101 - Simplilearn',
    'Introduction to Artificial Intelligence - Infosys',
    'Data Science Job Simulation - British Airways',
    'Python Programming - Guvi (Google for Education Partner)'
  ];

  return (
    <section id="about" className="py-20 px-4 bg-[#e8e4d9] border-t-8 border-black relative">
      <div className="max-w-6xl mx-auto">
        {/* Newspaper header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="border-y-4 border-black py-2 mb-4">
            <div className="text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] font-old-standard">
              ★ ★ ★ TECHNICAL EXPERTISE ★ ★ ★
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl mb-2 tracking-tight font-playfair font-black">
            SKILLS
          </h2>
          <div className="w-24 md:w-32 h-1 bg-black mx-auto mb-4" />
          <p className="text-lg md:text-xl max-w-2xl mx-auto font-libre">
            Proficient in Python, SQL, and cutting-edge AI/ML technologies
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="border-4 border-black bg-[#f5f1e8] p-6 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              <div className="border-4 border-black w-16 h-16 mb-4 flex items-center justify-center bg-white">
                <skill.icon size={32} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl mb-3 tracking-tight border-b-2 border-black pb-2 font-playfair font-bold">
                {skill.title.toUpperCase()}
              </h3>
              <p className="mb-4 leading-relaxed font-libre">
                {skill.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 border-2 border-black bg-white text-sm font-old-standard">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-4 md:border-8 border-black bg-white p-4 md:p-8 mb-8"
        >
          <div className="border-b-4 border-black pb-4 mb-4 md:mb-6">
            <h3 className="text-3xl md:text-4xl tracking-tight font-playfair font-black">
              EDUCATION
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h4 className="text-xl md:text-2xl mb-2 tracking-tight font-playfair font-bold">
                {education.degree}
              </h4>
              <p className="text-lg md:text-xl mb-2 italic font-libre">
                {education.specialization}
              </p>
              <p className="text-base md:text-lg mb-2 font-old-standard">
                {education.university}
              </p>
              <p className="text-sm md:text-base text-gray-600 font-old-standard">
                {education.period}
              </p>
            </div>
            <div className="flex items-center justify-center">
              <div className="border-4 border-black bg-red-700 text-white p-4 md:p-6 text-center rotate-3 transform scale-90 md:scale-100">
                <div className="text-xs tracking-widest mb-2">CGPA</div>
                <div className="text-4xl md:text-5xl font-playfair font-black">
                  {education.cgpa}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="border-4 border-black bg-[#f5f1e8] p-6"
        >
          <div className="border-b-2 border-black pb-3 mb-4">
            <h3 className="text-3xl tracking-tight font-playfair font-black">
              CERTIFICATIONS
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="w-6 h-6 border-2 border-black bg-black flex-shrink-0 mt-1" />
                <p className="font-libre">
                  {cert}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Decorative divider */}
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 border-t-4 border-black origin-left"
        />
      </div>
    </section>
  );
}
