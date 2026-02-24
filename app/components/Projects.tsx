import { projects } from '@/app/lib/projects'

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary dark:text-white">
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-50 dark:bg-slate-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 animate-slide-up hover:-translate-y-2 transition-transform"
            >
              {/* Project Image */}
              <div className="w-full h-48 bg-gradient-to-br from-accent to-blue-600 flex items-center justify-center text-white text-4xl font-bold">
                📦
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary dark:text-white mb-3">{project.title}</h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-accent dark:text-blue-300 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors text-center font-semibold"
                    >
                      Live
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 border-2 border-accent text-accent dark:text-blue-400 rounded-lg hover:bg-accent hover:text-white dark:hover:bg-blue-500 dark:hover:text-white transition-colors text-center font-semibold"
                    >
                      Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-accent text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors font-semibold"
          >
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
