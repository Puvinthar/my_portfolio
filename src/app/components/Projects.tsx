import { ExternalLink, Github, Brain, Database, Map, Zap, Bot, Shield, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Projects() {
  const projects = [
    {
      title: 'AI-Powered Medical Assistant',
      subtitle: 'Generative AI & NLP',
      description: 'Engineered a specialized medical agent using LLaMA3 and Ollama, implementing RAG (Retrieval-Augmented Generation) architecture to fetch verified information. Optimized response accuracy and reduced "hallucinations" by integrating a vector database for context-aware querying.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      tags: ['LLaMA3', 'Ollama', 'RAG', 'NLP', 'Vector DB'],
      icon: Brain,
      edition: 'Vol. I'
    },
    {
      title: 'Scalable ETL Data Pipeline',
      subtitle: 'Data Engineering',
      description: 'Developed a custom Python-based ETL framework to automate the ingestion, cleaning, and transformation of large-scale raw datasets. Designed the system to handle diverse data formats (CSV, JSON, SQL), reducing manual data preparation efforts by 50%.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      tags: ['Python', 'ETL', 'Data Pipeline', 'SQL'],
      icon: Database,
      edition: 'Vol. II'
    },
    {
      title: 'Smart Bus Route Optimizer',
      subtitle: 'Graph Algorithms & Optimization',
      description: 'Architected an optimization engine to determine the most efficient transit routes by analyzing distance, traffic patterns, and stop frequency. Utilized Probability Theory and Search Algorithms to minimize travel time and operational costs.',
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      tags: ['Graph Theory', 'Optimization', 'Algorithms', 'Python'],
      icon: Map,
      edition: 'Vol. III'
    },
    {
      title: 'Fraud Detection System',
      subtitle: 'Machine Learning & Classification',
      description: 'Developed a Fraud Detection System that reduced false positives by 25%, applying classification techniques highly relevant to fintech lending and UPI operations. Automated data pipelines to process over 1M data points for sentiment analysis.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      tags: ['Scikit-learn', 'Classification', 'Data Pipeline', 'ML'],
      icon: Zap,
      edition: 'Vol. IV'
    },
    {
      title: 'Agentic AI - Full Stack',
      subtitle: 'Autonomous Agents & LangGraph',
      description: 'An intelligent Agentic AI system that autonomously reasons, plans, and executes tasks using 4 specialized agents. Built with FastAPI, LangGraph, and PostgreSQL, featuring a ChatGPT-inspired UI and RAG capabilities.',
      image: 'https://images.unsplash.com/photo-1734597949889-f8e2ec87c8ea?q=80&w=1080&auto=format&fit=crop',
      tags: ['FastAPI', 'LangGraph', 'PostgreSQL', 'Llama 3', 'AI Agents'],
      icon: Bot,
      edition: 'Vol. V',
      demoLink: 'https://huggingface.co/spaces/lossleo/Agentic-AI-fullstack',
      codeLink: 'https://github.com/Puvinthar/Agentic-AI'
    },
    {
      title: 'Aegis Agent',
      subtitle: 'Intelligent Storage Guardian',
      description: 'A cross-platform desktop application that intelligently distinguishes between digital debris and professional assets. Features a heuristic engine, secure shredding, and a "Work Mode" safety vault to protect project files.',
      image: 'https://plus.unsplash.com/premium_photo-1700830452509-6e206a0d44d6?q=80&w=1080&auto=format&fit=crop',
      tags: ['Python', 'Desktop App', 'Cybersecurity', 'Automation', 'Heuristic Analysis'],
      icon: Shield,
      edition: 'Vol. VI',
      codeLink: 'https://github.com/YourUsername/Aegis-Agent'
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-[#f5f1e8] border-t-8 border-black relative">
      <div className="max-w-6xl mx-auto">
        {/* Newspaper masthead */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="border-4 md:border-8 border-black bg-black p-3 md:p-4 inline-block mb-4 md:mb-6">
            <h2 className="text-4xl sm:text-5xl md:text-7xl text-[#f5f1e8] tracking-tight font-playfair font-black">
              PROJECT WORKS
            </h2>
          </div>
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-4">
            <div className="h-px bg-black flex-1" />
            <p className="text-sm sm:text-lg tracking-widest whitespace-nowrap font-old-standard">
              LATEST DEVELOPMENTS • 2024-2025
            </p>
            <div className="h-px bg-black flex-1" />
          </div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="border-4 border-black bg-white hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              <div className="relative h-64 overflow-hidden border-b-4 border-black">
                <ImageWithFallback 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute top-4 left-4 bg-black text-white p-3 border-2 border-white">
                  <project.icon size={32} strokeWidth={2} />
                </div>
                <div className="absolute top-4 right-4 bg-red-700 text-white px-4 py-2 border-2 border-black rotate-3">
                  <div className="text-xs tracking-widest font-old-standard">
                    {project.edition}
                  </div>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <div className="border-b-2 border-black pb-3 mb-3">
                  <h3 className="text-2xl md:text-3xl tracking-tight leading-none font-playfair font-bold">
                    {project.title.toUpperCase()}
                  </h3>
                  <p className="text-xs md:text-sm tracking-wider mt-2 text-gray-600 font-old-standard">
                    {project.subtitle}
                  </p>
                </div>
                <p className="mb-4 leading-relaxed text-sm md:text-base font-libre">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 border-2 border-black bg-[#f5f1e8] text-sm font-old-standard">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 border-t-2 border-black pt-4">
                  {/* @ts-ignore */}
                  {project.demoLink ? (
                    <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition-all flex items-center justify-center font-playfair font-bold">
                      <ExternalLink size={16} className="mr-2" />
                      DEMO
                    </a>
                  ) : (
                    <button className="flex-1 px-4 py-2 border-2 border-black bg-black text-white hover:bg-white hover:text-black transition-all flex items-center justify-center font-playfair font-bold">
                      <ExternalLink size={16} className="mr-2" />
                      DEMO
                    </button>
                  )}
                  {/* @ts-ignore */}
                  {project.codeLink ? (
                    <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-2 border-2 border-black bg-white text-black hover:bg-black hover:text-white transition-all flex items-center justify-center font-playfair font-bold">
                      <Github size={16} className="mr-2" />
                      CODE
                    </a>
                  ) : (
                    <button className="flex-1 px-4 py-2 border-2 border-black bg-white text-black hover:bg-black hover:text-white transition-all flex items-center justify-center font-playfair font-bold">
                      <Github size={16} className="mr-2" />
                      CODE
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom border decoration */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="border-y-4 border-black py-3">
            <p className="text-sm tracking-[0.3em] font-old-standard">
              ✦ MORE PROJECTS IN DEVELOPMENT ✦
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
