export interface Skill {
  category: string
  items: string[]
}

export const skills: Skill[] = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL'],
  },
  {
    category: 'Tools & DevOps',
    items: ['Git', 'Docker', 'GitHub Actions', 'Vercel', 'AWS', 'Firebase'],
  },
  {
    category: 'Design',
    items: ['UI/UX Design', 'Figma', 'Responsive Design', 'Web Accessibility', 'Animation'],
  },
]
