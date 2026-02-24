export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-gray-50 dark:bg-slate-800 transition-colors duration-300"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary dark:text-white">
          About Me
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="animate-slide-up">
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              I'm a passionate full-stack developer with over 5 years of experience building web applications.
              I love transforming ideas into elegant solutions using modern technologies.
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              My expertise spans frontend development with React and Next.js, backend services with Node.js and Python,
              and database design with PostgreSQL and MongoDB. I'm committed to writing clean, maintainable code and
              creating seamless user experiences.
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              When I'm not coding, I enjoy contributing to open-source projects, writing technical blogs, and exploring
              new technologies in the web development ecosystem.
            </p>

            <a
              href="#contact"
              className="inline-block px-8 py-3 bg-accent text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors font-semibold"
            >
              Let's Connect
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: '50+', label: 'Projects Completed' },
              { number: '30+', label: 'Happy Clients' },
              { number: '5+', label: 'Years Experience' },
              { number: '100%', label: 'Satisfaction Rate' },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-accent dark:text-blue-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
