import profile from "./assets/gopika.jpg";
import aws from "./assets/certificates/aws.jpg";
import nptel from "./assets/certificates/nptel.jpg";
import laravel from "./assets/certificates/laravel.jpg";

export default function Portfolio() {
  const skills = [
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "MongoDB",
    "Git",
    "Express.js",
    "MySQL",
  ];

  const projects = [
    {
      title: "Hospital Queue Management System",
      description:
        "Full-stack system designed to manage patient queues and streamline appointments.",
      tech: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/Gopika006",
      image:
        "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Book Library Management",
      description:
        "Application to manage books, users, and borrowing operations.",
      tech: ["React", "Express", "MongoDB"],
      github: "https://github.com/Gopika006",
      image:
        "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-slate-900 text-white">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/30 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-400">
            V.Gopika
          </h1>

          <div className="flex gap-6">
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#skills" className="hover:text-cyan-400">Skills</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-16 px-6">

        <div className="relative">
          <div className="absolute inset-0 bg-cyan-400 blur-3xl opacity-30 rounded-full"></div>

          <img
            src={profile}
            alt="Gopika"
            className="relative w-72 h-72 rounded-full object-cover border-4 border-cyan-400 shadow-2xl"
          />
        </div>

        <div className="max-w-2xl text-center md:text-left">
          <p className="text-cyan-400 tracking-[4px] uppercase mb-4">
            Final Year IT Student
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I'm <span className="text-cyan-400">V.Gopika</span>
          </h1>

          <p className="text-slate-300 text-lg leading-8">
            Passionate Full Stack Developer focused on building scalable web
            applications using React, Node.js, MongoDB, and modern frontend technologies.
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-4xl font-bold mb-10 text-cyan-400">
            About Me
          </h2>

          <div className="bg-white/5 rounded-3xl border border-white/10 p-8">
            <p className="text-slate-300 text-lg leading-8">
              I am a Final Year Information Technology student passionate about
              backend and full stack development. I enjoy creating responsive
              web applications and continuously learning new technologies.
            </p>
          </div>

        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-6 bg-black/20">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Skills
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-5">

            {skills.map((skill) => (
              <div
                key={skill}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:scale-105 transition"
              >
                {skill}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Internship */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-4xl font-bold mb-10 text-cyan-400">
            Internship Experience
          </h2>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-2xl font-bold mb-3">
              Python Full Stack Development Intern
            </h3>

            <p className="text-cyan-300 mb-4">
              Femtosoft Technologies — Chennai | 2025
            </p>

            <p className="text-slate-300 leading-7">
              Worked on frontend and backend development concepts,
              database integration, and responsive web applications.
            </p>

          </div>

        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-105 transition"
              >

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">

                  <h3 className="text-2xl font-bold mb-4">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    className="inline-block px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
                  >
                    View Project
                  </a>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 px-6 bg-black/20">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Certifications
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white/5 rounded-3xl overflow-hidden border border-white/10 hover:scale-105 transition">
              <img src={nptel} alt="NPTEL" className="w-full h-56 object-cover" />

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  NPTEL Cloud Computing
                </h3>

                <p className="text-slate-300">
                  Elite Certification
                </p>
              </div>
            </div>

            <div className="bg-white/5 rounded-3xl overflow-hidden border border-white/10 hover:scale-105 transition">
              <img src={aws} alt="AWS" className="w-full h-56 object-cover" />

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  AWS Cloud Infrastructure
                </h3>

                <p className="text-slate-300">
                  Cloud Services Certification
                </p>
              </div>
            </div>

            <div className="bg-white/5 rounded-3xl overflow-hidden border border-white/10 hover:scale-105 transition">
              <img src={laravel} alt="Laravel" className="w-full h-56 object-cover" />

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  Laravel Framework
                </h3>

                <p className="text-slate-300">
                  Web Application Development
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-8 text-cyan-400">
            Contact Me
          </h2>

          <div className="flex flex-wrap justify-center gap-5">

            <a
              href="mailto:gopikavenkatram2006@gmail.com"
              className="px-8 py-3 rounded-2xl bg-cyan-500 text-black font-semibold"
            >
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/gopika-venkatram-568596299"
              target="_blank"
              className="px-8 py-3 rounded-2xl border border-cyan-400"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/Gopika006"
              target="_blank"
              className="px-8 py-3 rounded-2xl border border-cyan-400"
            >
              GitHub
            </a>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 text-center text-slate-400">
        © 2026 V.Gopika. All rights reserved.
      </footer>

    </div>
  );
}