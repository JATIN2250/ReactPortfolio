import React from "react";

const experiences = [
  {
    role: "Research Engineer Trainee",
    company: "Zeetron Networks, Jaipur",
    date: "May 2024 – July 2024",
    description: [
      "Cleaned and analyzed 25k+ rows of sample usage/log data with Python (Pandas/NumPy/Matplotlib) to support EDA and testing.",
      "Built repeatable EDA checks (missing values, outliers, distributions), reducing data prep time by 25% across iterations.",
      "Developed a movie ticket booking system with a Tkinter-based GUI and MySQL backend (seat selection, booking, validation).",
      "Created MySQL → Pandas ingestion utilities that cut manual validation steps by 30% via automated sanity checks and summaries.",
      "Collaborated with 1 teammate using Git/GitHub to maintain a modular, testable codebase and faster reviews."
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="bg-gray-100 py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-600 mb-12">
          Experience
        </h2>

        {/* Timeline */}
        <div className="relative border-l-2 border-blue-600 ml-4">
          {experiences.map((exp, index) => (
            <div key={index} className="mb-10 ml-6 relative" data-aos="zoom-in-up" data-aos-delay={200 + index * 100}>
              {/* Dot */}
              <span className="absolute -left-11 top-0 w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow"></span>

              {/* Card */}
              <div className="bg-white p-6 rounded-md shadow-md hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-xl font-semibold">{exp.role}</h3>
                <p className="text-gray-500 italic">{exp.company}</p>
                <p className="text-gray-400 text-sm mb-4">{exp.date}</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  {exp.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
