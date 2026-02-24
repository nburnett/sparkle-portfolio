import { skills } from '@/app/lib/skills'

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-primary dark:text-white">
          Skills & Technologies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-700 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow animate-slide-up"
            >
              <h3 className="text-xl font-bold text-accent dark:text-blue-400 mb-6">{skillGroup.category}</h3>

              <ul className="space-y-3">
                {skillGroup.items.map((item) => (
                  <li key={item} className="flex items-center text-gray-700 dark:text-gray-300">
                    <span className="w-2 h-2 bg-accent dark:bg-blue-400 rounded-full mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Proficiency Level */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-primary dark:text-white mb-8 text-center">Proficiency Levels</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { skill: 'React & Next.js', level: 95 },
              { skill: 'TypeScript', level: 90 },
              { skill: 'Tailwind CSS', level: 95 },
              { skill: 'Node.js & Express', level: 85 },
              { skill: 'Database Design', level: 80 },
              { skill: 'UI/UX Design', level: 75 },
            ].map((item) => (
              <div key={item.skill}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-800 dark:text-gray-200">{item.skill}</span>
                  <span className="text-accent dark:text-blue-400 font-semibold">{item.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                  <div
                    className="bg-accent dark:bg-blue-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${item.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
