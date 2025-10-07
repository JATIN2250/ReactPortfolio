import { useState, useEffect } from 'react';

const Certificates = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const certificates = [
    {
      id: 1,
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte (Forage)",
      date: "June 2025",
      logo: "/images/deloitte-logo.svg"
    },
    {
      id: 2,
      title: "AWS Data Engineering Virtual Internship",
      issuer: "AICTE-Eduskill",
      date: "March 2025",
      logo: "/images/aws-logo.svg"
    },
    {
      id: 3,
      title: "Python for Data Science",
      issuer: "NPTEL",
      date: "January–February 2024",
      logo: "/images/nptel-logo.svg"
    },
    {
      id: 4,
      title: "Databases and SQL for Data Science with Python",
      issuer: "IBM",
      date: "November 2024",
      logo: "/images/ibm-logo.svg"
    }
  ];

  return (
    <section id="certificates" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className={`transition-all duration-1000 transform ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-3xl font-bold text-center mb-2">Certificates</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto mb-12 rounded-full"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((cert, index) => (
              <div 
                key={cert.id}
                className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${visible ? 'opacity-100' : 'opacity-0'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
                data-aos="zoom-in-up"
                data-aos-delay={200 + index * 100}
              >
                <div className="p-6 flex flex-col items-center">
                  <div className="w-20 h-20 mb-4 flex items-center justify-center">
                    <img 
                      src={cert.logo} 
                      alt={`${cert.issuer} logo`} 
                      className="max-w-full max-h-full"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-center mb-2">{cert.title}</h3>
                  <p className="text-indigo-600 font-medium text-center mb-1">{cert.issuer}</p>
                  <p className="text-gray-500 text-sm text-center">{cert.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;