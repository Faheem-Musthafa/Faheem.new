import React, { useState } from 'react';
import { ExternalLink, Github, Filter } from 'lucide-react';
import { Project } from '../../types';

const projects: Project[] = [
  {
    id: 1,
    title: 'Sip\'n\'Sync',
    description: 'Sip\'n\'Sync is a modern web application for managing and registering for events. The application allows users to browse events, filter by category, and register for events they\'re interested in attending.',
    category: 'Web Development',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    technologies: ['React', 'Node.js'],
    demoUrl: 'https://sip-n-sync.vercel.app/',
    githubUrl: 'https://github.com/Faheem-Musthafa/sip-n-sync'
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A professional, modern web application for real-time road condition reporting and community safety. Built with React, TypeScript, and Supabase for instant updates and seamless user experience.',
    category: 'Web Development',
    imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=800&q=80',
    technologies: ['React', 'google-sheet' , 'map'],
    demoUrl: 'https://hackathon-kappa-henna.vercel.app/',
    githubUrl: 'https://github.com/Faheem-Musthafa/Route-Report-system'
  },
  {
    id: 3,
    title: 'Booking System',
    description: 'A simple booking system',
    category: 'Web Development',
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    technologies: ['React', 'Node.js'],
    demoUrl: 'https://book-me-xi.vercel.app/',
    githubUrl: 'https://github.com/Faheem-Musthafa/BookMe'
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'A personal portfolio website to showcase my skills and projects. Built with React and Tailwind CSS for a modern, responsive design.',
    category: 'Web Development',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    technologies: ['Html', 'CSS'],
    demoUrl: 'https://fawaz-portfoilio.vercel.app/',
    githubUrl: 'https://github.com/Faheem-Musthafa/Fawaz_portfoilio'
  },
  {
    id : 5,
    title: 'Speed Typing',
    description: 'A simple speed typing game to test your typing skills. Built with React and TypeScript for a fun and interactive experience.',
    category: 'Web Development',
    imageUrl: 'https://images.unsplash.com/photo-1521790982508-1b2f0c3d4c5e?auto=format&fit=crop&w=800&q=80',
    technologies: ['React', 'css' , 'js' , 'Fire base'],
    demoUrl: '#',
    githubUrl: 'https://github.com/Faheem-Musthafa/Min-Project-Speed-Typing'
  }
];

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  
  const categories = ['all', ...new Set(projects.map(project => project.category))];
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A showcase of my recent work across web development, mobile apps, and design projects
          </p>
        </div>
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center bg-white rounded-lg p-1 shadow-sm">
            <Filter size={16} className="text-gray-400 ml-3 mr-2" />
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-md transition-all duration-300 ${
                  filter === category
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center space-x-4 transition-opacity duration-300 ${
                  hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <a
                    href={project.demoUrl}
                    className="p-3 bg-white rounded-full text-gray-800 hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="p-3 bg-white rounded-full text-gray-800 hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <Github size={20} />
                  </a>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map(tech => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <a
                    href={project.demoUrl}
                    className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                  >
                    View Project
                    <ExternalLink size={14} className="ml-1" />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="text-gray-500 hover:text-gray-700 text-sm flex items-center"
                  >
                    Source Code
                    <Github size={14} className="ml-1" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Interested in working together?</p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Start a Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;