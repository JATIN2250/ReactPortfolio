import React, { useState, useEffect } from 'react';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false); // ok: boolean state for mount animation [web:1]
  const [filter, setFilter] = useState('all'); // ok: filter state [web:1]

  // Animation effect on component mount
  useEffect(() => {
    setIsVisible(true); // triggers enter animation classes [web:1]
  }, []);

  // Project data
  const projects = [
    {
      id: 1,
      title: "American Sign Language Recognition",
      description:
        "Developed a real-time DL app that translates ASL gestures into text using MediaPipe, TensorFlow/Keras, and Tkinter. Achieved 90%+ test accuracy with 96.5% precision and 96.6% F1-score on a custom dataset of 25+ gestures. Optimized model generalization via data augmentation and dropout, reducing overfitting by 20%. Built end-to-end ML pipeline: data labeling, model training, performance tuning, and GUI deployment.",
      image:
        "https://tse2.mm.bing.net/th/id/OIP.jfgXuLftniEckgAEytcXXwHaE_?pid=Api&P=0&h=180",
      technologies: [
        "Python",
        "TensorFlow",
        "Keras",
        "MediaPipe",
        "Tkinter",
        "Computer Vision",
      ],
      category: "ml-ai",
      link: "https://github.com/JATIN2250/ASL-Language_Recognition-System",
      period: "January 2025 – May 2025",
    },
    {
      id: 2,
      title: "AI Job Dashboard",
      description:
        "Built an interactive job market dashboard using Python and Streamlit to analyze AI/ML job trends. Processed and cleaned 10K+ job listings; extracted data on titles, locations, skills, and salary insights. Integrated Plotly, Seaborn, and Matplotlib to visualize trends via dynamic charts and multi-tab views. Deployed dashboard on Streamlit Cloud with responsive UI and user-friendly filtering capabilities.",
      image:
        "https://tse1.mm.bing.net/th/id/OIP.MoYhzU6XS1nzs0tnFqMtIgHaHd?pid=Api&P=0&h=180",
      technologies: [
        "Python",
        "Streamlit",
        "Plotly",
        "Seaborn",
        "Matplotlib",
        "Data Analysis",
      ],
      category: "data-analysis",
      link: "https://github.com/JATIN2250/AI_Job_Dashboard",
      period: "May 2025 – June 2025",
    },
  ];

  // Filter categories
  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'data-analysis', name: 'Data Analysis' },
    { id: 'ml-ai', name: 'ML & AI' },
  ];

  // Filter projects based on selected category
  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-12 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold relative inline-block group">
            Projects
            <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 to-purple-600 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mt-2 rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore my portfolio of projects spanning data analysis, machine learning, and AI applications.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-4 py-2 rounded-full transition-all duration-300 ${
                filter === category.id
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
              data-aos="zoom-in-up"
              data-aos-delay={200 + index * 100} // fixed: index now defined in this scope [web:1]
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-xl ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-aos="fade-up"
              data-aos-delay={index * 100} // optional: align AOS with Tailwind delay [web:19]
            >
              {/* Project image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white">
                    <h3 className="text-lg font-bold">{project.title}</h3>
                  </div>
                </div>
              </div>

              {/* Project details */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{project.title}</h3>
                <p className="text-sm text-indigo-600 font-medium mb-2">{project.period}</p>
                <p className="text-gray-600 mb-4">{project.description}</p>

                {/* Technologies used */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs font-medium bg-indigo-100 text-indigo-800 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project link */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg transition-all duration-300 hover:shadow-md hover:-translate-y-1 flex items-center"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  View on GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
