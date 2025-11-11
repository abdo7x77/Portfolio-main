"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Calendar } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "ZChat",
    description:
      "ZChat is a modern messaging platform supporting private and group chats, as well as high-quality video calls. Built with real-time data handling, secure authentication, and rich chat features.",
    image: "/zchat.png",
    techStack: ["Next.js", "React", "TypeScript", "TailwindCSS", "Clerk", "Convex", "Stream"],
    demoUrl: "https://zchat-lyart.vercel.app/",
    githubUrl: "https://github.com/abdo7x77/ZChat-Chat-App",
    date: "2025",
    featured: true,
  },
  {
    id: 2,
    title: "Ticket Market",
    description:
      "Built a full-stack ticket platform with secure auth (Clerk), payments (Stripe), real-time updates, file storage, cron jobs, and modern UI (Shadcn).",
    image: "/ticketer.png",
    techStack: ["Next.js 15", "React 19", "TypeScript", "TailwindCSS", "Clerk", "Stripe", "Convex"],
    demoUrl: "https://ticket-market-nine.vercel.app/",
    githubUrl: "https://github.com/abdo7x77/my-ticket.git",
    date: "2025",
    featured: true,
  },
  {
    id: 3,
    title: "E-commerce Platform",
    description:
      "Developed an e-commerce platform for selling custom PlayStation controllers with secure payments and a responsive UI.",
    image: "/etrade.png",
    techStack: ["Next.js", "React", "TypeScript", "TailwindCSS", "Stripe"],
    demoUrl: "https://e-trade.vercel.app/",
    githubUrl: "https://github.com/abdo7x77",
    date: "2024",
    featured: true,
  },
  {
    id: 4,
    title: "Dubai Safari",
    description:
      "Built an interactive wildlife exploration platform using React.js, Maps API, and real-time data to enhance user immersion.",
    image: "/dubi.png",
    techStack: ["React.js", "Maps API", "JavaScript", "TailwindCSS"],
    demoUrl: "https://dubai-desert-safari-main-wqy4.vercel.app/",
    githubUrl: "https://github.com/abdo7x77",
    date: "2024",
    featured: true,
  },
  {
    id: 5,
    title: "Facebook Clone",
    description:
      "Developed a Facebook-like social media platform with user authentication, real-time posts, likes, comments, and friend management.",
    image: "/face.png",
    techStack: ["Next.js", "React", "TypeScript", "TailwindCSS", "Firebase", "Cloudinary"],
    demoUrl: "https://face-book-app.vercel.app/",
    githubUrl: "https://github.com/abdo7x77/facebook-clone",
    date: "2025",
    featured: true,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-20 px-3 sm:px-4 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12 sm:mb-16"
          style={{ willChange: "transform, opacity" }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
            Featured Projects
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-primary mx-auto mb-6 sm:mb-8"></div>
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.28), ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-card rounded-lg border border-primary/20 overflow-hidden hover:shadow-lg transition-all duration-300 group card-glow"
            >
              <div className="relative h-40 sm:h-48 bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/20 rounded-full flex items-center justify-center">
                    <Image fill src={project.image} alt={project.title} />
                  </div>
                </div>
                {project.featured && (
                  <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                    Featured
                  </div>
                )}
              </div>

              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground group-hover:text-primary transition-colors flex-1 pr-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-xs text-muted-foreground whitespace-nowrap">
                    <Calendar className="w-3 h-3 mr-1" />
                    {project.date}
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-3 sm:mb-4 text-xs sm:text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-2 sm:space-x-3">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center px-3 sm:px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs sm:text-sm font-medium hover:bg-primary/90 transition-colors glow-blue-soft"
                  >
                    <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Demo
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center px-3 sm:px-4 py-2 border border-primary/30 rounded-lg text-xs sm:text-sm font-medium hover:bg-primary/10 hover:border-primary/50 transition-colors glow-blue-soft"
                  >
                    <Github className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Code
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
