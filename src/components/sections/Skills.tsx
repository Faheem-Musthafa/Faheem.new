import React from 'react';
import { Code2, Palette, Database, Smartphone, Globe, Zap } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Code2 className="text-blue-600" size={32} />,
      skills: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'Tailwind CSS', 'SASS'],
      color: 'blue'
    },
    {
      title: 'Backend Development',
      icon: <Database className="text-green-600" size={32} />,
      skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL', 'REST APIs'],
      color: 'green'
    },
    {
      title: 'Mobile Development',
      icon: <Smartphone className="text-purple-600" size={32} />,
      skills: ['React Native', 'Flutter', 'iOS', 'Android', 'Expo', 'Firebase'],
      color: 'purple'
    },
    {
      title: 'Design & UX',
      icon: <Palette className="text-pink-600" size={32} />,
      skills: ['Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'Prototyping'],
      color: 'pink'
    },
    {
      title: 'DevOps & Tools',
      icon: <Globe className="text-orange-600" size={32} />,
      skills: ['AWS', 'Docker', 'Git', 'CI/CD', 'Linux', 'Kubernetes'],
      color: 'orange'
    },
    {
      title: 'Performance',
      icon: <Zap className="text-yellow-600" size={32} />,
      skills: ['Optimization', 'SEO', 'Analytics', 'Testing', 'Monitoring', 'Security'],
      color: 'yellow'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern digital experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={category.title}
              className="group p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200"
            >
              <div className="flex items-center mb-4">
                <div className={`p-3 bg-${category.color}-50 rounded-lg mr-4 group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1 bg-${category.color}-50 text-${category.color}-700 text-sm rounded-full hover:bg-${category.color}-100 transition-colors cursor-default`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 p-6 bg-gray-50 rounded-xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">5+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">50+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">30+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;