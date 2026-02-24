export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary dark:bg-slate-900 text-white dark:text-gray-300 py-12 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-2 text-white">Sparkle</h3>
            <p className="text-gray-400 dark:text-gray-400">
              A passionate developer creating beautiful and functional web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Projects', 'Skills', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 dark:text-gray-400 hover:text-accent dark:hover:text-blue-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Follow Me</h4>
            <div className="flex gap-4">
              {[
                { name: 'GitHub', url: 'https://github.com', icon: '🐙' },
                { name: 'Twitter', url: 'https://twitter.com', icon: '𝕏' },
                { name: 'LinkedIn', url: 'https://linkedin.com', icon: '💼' },
                { name: 'Email', url: 'mailto:hello@sparkle.dev', icon: '✉️' },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl hover:scale-125 transition-transform duration-300"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 dark:border-slate-700 pt-8 text-center text-gray-400 dark:text-gray-500">
          <p>
            © {currentYear} Sparkle Portfolio. All rights reserved. | Built with{' '}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent dark:text-blue-400 hover:underline"
            >
              Next.js
            </a>
            {' and '}
            <a
              href="https://tailwindcss.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent dark:text-blue-400 hover:underline"
            >
              Tailwind CSS
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
