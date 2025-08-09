import React from 'react';
import { Award, Users, Coffee, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Award className="text-blue-600" size={24} />, value: '5+', label: 'Years Experience' },
    { icon: <Users className="text-green-600" size={24} />, value: '50+', label: 'Happy Clients' },
    { icon: <Coffee className="text-orange-600" size={24} />, value: '200+', label: 'Projects Completed' },
    { icon: <Clock className="text-purple-600" size={24} />, value: '24/7', label: 'Support Available' }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold mb-6">About Me</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  I'm a passionate full-stack developer and designer with over 5 years of experience 
                  creating digital solutions that make a difference. My journey began with a curiosity 
                  about how things work on the web, and it has evolved into a career dedicated to 
                  crafting exceptional user experiences.
                </p>
                <p>
                  I specialize in modern web technologies including React, TypeScript, Node.js, and 
                  cloud platforms. My approach combines technical expertise with creative problem-solving 
                  to deliver solutions that are not only functional but also beautiful and intuitive.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to 
                  open-source projects, or sharing knowledge through blog posts and community talks.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-50 rounded-lg">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Let's Talk
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                View Portfolio
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative z-10 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
                alt="Developer workspace"
                className="w-full rounded-xl shadow-lg"
              />
            </div>
            {/* Floating cards */}
            <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">Available for work</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">98%</div>
                <div className="text-xs text-gray-600">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;