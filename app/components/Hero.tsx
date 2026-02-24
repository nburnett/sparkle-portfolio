export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-gray-50 dark:from-slate-900 dark:to-slate-800 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 text-center">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary dark:text-white">
            Hi, I'm <span className="text-accent dark:text-blue-400">Sparkle</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Full-stack developer passionate about building beautiful, performant, and user-centric web experiences.
            Specialized in React, Next.js, and modern web technologies.
          </p>

          <div className="flex gap-4 justify-center mb-12 flex-wrap">
            <a
              href="#projects"
              className="px-8 py-3 bg-accent text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors font-semibold"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-accent text-accent dark:text-blue-400 rounded-lg hover:bg-accent hover:text-white dark:hover:bg-blue-500 dark:hover:text-white transition-colors font-semibold"
            >
              Get In Touch
            </a>
          </div>

          <div className="flex justify-center gap-6 text-4xl">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-125 transition-transform duration-300"
              title="GitHub"
            >
              🐙
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-125 transition-transform duration-300"
              title="Twitter"
            >
              𝕏
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-125 transition-transform duration-300"
              title="LinkedIn"
            >
              💼
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-accent dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
