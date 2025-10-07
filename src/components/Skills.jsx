import React from "react";
import SkillCard from "./skillcard";

const Skills = ({ isVisible }) => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Python", "SQL", "Java"],
      bgColor: "from-blue-500 to-blue-600",
      iconClass: "fas fa-code",
    },
    {
      title: "Data Analysis",
      skills: ["Power BI", "Tableau", "Data Cleaning", "EDA", "KPI Dashboards"],
      bgColor: "from-purple-500 to-purple-600",
      iconClass: "fas fa-chart-bar",
    },
    {
      title: "ML & AI",
      skills: ["Machine Learning", "Model Evaluation", "Feature Engineering"],
      bgColor: "from-green-500 to-green-600",
      iconClass: "fas fa-brain",
    },
    {
      title: "GenAI & AI-Assisted Analytics",
      skills: ["ChatGPT", "Copilot", "Gemini", "NotebookLM"],
      bgColor: "from-yellow-500 to-yellow-600",
      iconClass: "fas fa-robot",
    },
    {
      title: "Libraries/Frameworks",
      skills: [
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "TensorFlow",
        "Keras",
        "Streamlit",
        "Langchain",
      ],
      bgColor: "from-red-500 to-red-600",
      iconClass: "fas fa-cubes",
    },
    {
      title: "LLMs",
      skills: ["Llama (local/inference)", "Gemini", "GPT-family"],
      bgColor: "from-indigo-500 to-indigo-600",
      iconClass: "fas fa-comment-dots",
    },
    {
      title: "Databases",
      skills: ["MySQL"],
      bgColor: "from-blue-600 to-blue-700",
      iconClass: "fas fa-database",
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "Jupyter Notebook", "Google Colab"],
      bgColor: "from-gray-600 to-gray-700",
      iconClass: "fas fa-tools",
    },
  ];

  return (
    <section
      id="skills"
      className="py-16 bg-gradient-to-br from-gray-100 to-gray-200"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          data-aos="fade-up"
        >
          <h2 className="text-3xl md:text-4xl font-bold relative inline-block">
            Skills
            <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 to-purple-600 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto mt-2 rounded-full"></div>
        </div>

        {/* Skill Cards Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-aos="zoom-in-up"
          data-aos-delay="200"
        >
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              category={category}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
