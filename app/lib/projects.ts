export interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  link?: string
  github?: string
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce platform built with Next.js, featuring product management, shopping cart, and payment integration.',
    image: '/projects/ecommerce.jpg',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe'],
    link: 'https://example-ecommerce.com',
    github: 'https://github.com/sparkle/ecommerce',
  },
  {
    id: '2',
    title: 'Real-time Chat Application',
    description:
      'A real-time chat application with WebSocket support, user authentication, and message persistence using MongoDB.',
    image: '/projects/chat-app.jpg',
    tags: ['React', 'Node.js', 'WebSocket', 'MongoDB'],
    link: 'https://example-chat.com',
    github: 'https://github.com/sparkle/chat-app',
  },
  {
    id: '3',
    title: 'Task Management Dashboard',
    description:
      'A collaborative task management dashboard with real-time updates, team collaboration features, and data visualization.',
    image: '/projects/task-dashboard.jpg',
    tags: ['Next.js', 'React Query', 'PostgreSQL', 'Chart.js'],
    link: 'https://example-tasks.com',
    github: 'https://github.com/sparkle/task-dashboard',
  },
  {
    id: '4',
    title: 'Weather Forecast App',
    description:
      'A beautiful weather forecast application with geolocation, weather maps, and multi-day forecasts using OpenWeather API.',
    image: '/projects/weather-app.jpg',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'OpenWeather API'],
    link: 'https://example-weather.com',
    github: 'https://github.com/sparkle/weather-app',
  },
  {
    id: '5',
    title: 'Content Management System',
    description:
      'A headless CMS built with Next.js and GraphQL, featuring rich text editing, media management, and API-first architecture.',
    image: '/projects/cms.jpg',
    tags: ['Next.js', 'GraphQL', 'TypeScript', 'Prisma'],
    link: 'https://example-cms.com',
    github: 'https://github.com/sparkle/cms',
  },
  {
    id: '6',
    title: 'Personal Blog',
    description:
      'A modern blogging platform built with Next.js, MDX for content, and optimized for SEO with dynamic routing.',
    image: '/projects/blog.jpg',
    tags: ['Next.js', 'MDX', 'Tailwind CSS', 'SEO'],
    link: 'https://example-blog.com',
    github: 'https://github.com/sparkle/blog',
  },
]
