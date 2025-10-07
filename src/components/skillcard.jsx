import React from "react";

const SkillCard = ({ category, index, isVisible }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-xl ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      data-aos="zoom-in-up"
      data-aos-delay={200 + index * 100}
    >
      {/* Card Header */}
      <div
        className={`p-4 bg-gradient-to-r ${category.bgColor} text-white flex items-center justify-between`}
      >
        <h3 className="text-lg md:text-xl font-semibold">{category.title}</h3>
        <i className={`${category.iconClass} text-2xl`}></i>
      </div>

      {/* Card Body */}
      <div className="p-5">
        <ul className="space-y-2">
          {category.skills.map((skill, skillIndex) => (
            <li
              key={skillIndex}
              className="flex items-center transition-all duration-300 hover:translate-x-2"
            >
              <span className="h-2 w-2 rounded-full bg-indigo-500 mr-2"></span>
              <span>{skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SkillCard;
