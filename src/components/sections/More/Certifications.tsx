import { motion } from 'framer-motion';
import { Award, Link as LinkIcon, Calendar, CheckCircle } from 'lucide-react';

const certifications = [
  {
    id: 1,
    title: 'Machine Learning',
    issuer: 'None',
    date: 'Ongoing',
    // credentialId: 'UC-123456789',
    // credentialUrl: 'https://example.com/credentials/1',
    image: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    skills: ['Supervised Learning', 'Unsupervise Learning', 'Reinforcement Learning',]
  },
  {
    id: 2,
    title: 'Devops',
    issuer: 'Coursera',
    date: 'Nov 2024',
    credentialUrl: 'https://drive.google.com/file/d/15O2yOfVEFa1-KGDQEvSG1PuuErrzpT0J/view?usp=drive_link',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    skills: ['Git-Github', 'Bah Scripting', 'Python', 'Containers']
  },
  {
    id: 3,
    title: 'Ethical Hacking',
    issuer: 'NPTEL',
    date: 'Oct 2024',
    credentialUrl: 'https://drive.google.com/file/d/1unRTSGflPoAjRbmtYkvPMdf_5p8ookVr/view?usp=drive_link',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    skills: ['Networking', 'Basic of Ethical Hacking']
  },
  {
    id: 4,
    title: 'Advanced Fronted development',
    issuer: 'Board Infinity',
    date: 'July 2024',
    credentialUrl: 'https://drive.google.com/file/d/1ntHAXuzoYc1wBzFN198ABZ4UGbgU4sr_/view?usp=drive_link',
    image: 'https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    skills: ['Advanced React', 'Bootstrap', 'Tailwind CSS']
  },
  {
    id: 5,
    title: 'Frontend development',
    issuer: 'Linkedin Learning',
    date: 'Feb 2023',
    credentialUrl: 'https://drive.google.com/file/d/10crr5fYtoUOzI7t5kK2-_Acg0w3Pbkrs/view?usp=drive_link',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    skills: ['JavaScript', 'HTML', 'CSS','React']
  }
];

const Certifications = () => {
  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({ 
      opacity: 1, 
      y: 0,
      transition: { 
        delay: 0.1 * i,
        duration: 0.5
      }
    })
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto"
    >
      <motion.div
        variants={fadeInUpVariants}
        custom={0}
        className="mb-10"
      >
        <p className="text-text-secondary text-center max-w-3xl mx-auto">
          These certifications represent my commitment to continuous learning and skill development across various technologies and domains.
        </p>
      </motion.div>

      <div className="space-y-8">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.id}
            variants={fadeInUpVariants}
            custom={index + 1}
            className="bg-background-secondary rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-lg group"
          >
            <div className="md:flex">
              <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background-primary to-transparent opacity-70"></div>
              </div>
              
              <div className="p-6 md:w-2/3">
                <div className="flex items-center mb-2">
                  <Award size={20} className="text-accent-blue mr-2" />
                  <h3 className="text-xl font-bold group-hover:text-accent-blue transition-colors duration-300">
                    {cert.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap items-center text-text-secondary mb-4">
                  <span className="mr-4 flex items-center">
                    <Calendar size={16} className="mr-1" /> {cert.date}
                  </span>
                  <span>Issued by {cert.issuer}</span>
                </div>
                
                <div className="mb-4">
                  {/* <p className="text-sm text-text-secondary">
                    Credential ID: {cert.credentialId}
                  </p> */}
                  <a 
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-blue flex items-center text-sm mt-1 hover:underline"
                  >
                    <LinkIcon size={14} className="mr-1" /> View Credential
                  </a>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium mb-2">Skills Acquired:</h4>
                  <div className="flex flex-wrap">
                    {cert.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex} 
                        className="flex items-center text-xs mr-3 mb-2 text-text-secondary"
                      >
                        <CheckCircle size={12} className="text-accent-blue mr-1" /> {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Certifications;