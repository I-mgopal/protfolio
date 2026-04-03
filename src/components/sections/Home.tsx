import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download } from 'lucide-react';

const Home = () => {
  const [typedText, setTypedText] = useState('');
  const [currentProfessionIndex, setCurrentProfessionIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const professions = [
    'Frontend Developer',
    'ML Developer',
    'AI Developer',
    'Blockchain Enthusiast'
  ];
  
  useEffect(() => {
    const currentProfession = professions[currentProfessionIndex];
    
    const handleTyping = () => {
      if (isDeleting) {
        setTypedText(currentProfession.substring(0, typedText.length - 1));
        
        if (typedText.length === 0) {
          setIsDeleting(false);
          setCurrentProfessionIndex((currentProfessionIndex + 1) % professions.length);
        }
      } else {
        setTypedText(currentProfession.substring(0, typedText.length + 1));
        
        if (typedText.length === currentProfession.length) {
          setTimeout(() => {
            setIsDeleting(true);
          }, 1500);
        }
      }
    };
    
    const typingSpeed = isDeleting ? 50 : 100;
    const timer = setTimeout(handleTyping, typingSpeed);
    
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentProfessionIndex, professions]);

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-16">
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-5 pointer-events-none">
        {Array.from({ length: 144 }).map((_, i) => (
          <motion.div
            key={i}
            className="border border-accent-blue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 + Math.random() * 0.5 }}
            transition={{ 
              repeat: Infinity, 
              repeatType: "reverse", 
              duration: 2 + Math.random() * 3 
            }}
          />
        ))}
      </div>
      
      <div className="z-10 text-center px-4 max-w-6xl">
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Hello, I'm <span className="text-accent-blue">Gopal Mondal</span>
        </motion.h1>
        
        <motion.div
          className="text-xl md:text-3xl lg:text-4xl font-light mb-8 h-16 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          I am a{' '}
          <span className="text-accent-blue font-mono ml-2 border-r-2 border-accent-blue pr-1">
            {typedText}
          </span>
        </motion.div>
        
        <motion.p
          className="text-text-secondary text-lg md:text-xl max-w-3xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          I am a third-year B.Tech Computer Science and Engineering (CSE) student, 
          passionate about building beautiful, responsive web applications with modern technologies.  
          I love creating innovative solutions at the intersection of 
          web development, machine learning, and blockchain.
        </motion.p>
        
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <a 
            href="#projects" 
            className="px-8 py-3 bg-accent-blue text-black font-medium rounded-full hover:bg-opacity-80 transition-all duration-300"
          >
            View My Work
          </a>
          <a 
            href="/resume.pdf" 
            download
            className="px-8 py-3 bg-transparent border border-accent-blue text-accent-blue font-medium rounded-full hover:bg-accent-blue/10 transition-all duration-300 flex items-center"
          >
            <Download size={18} className="mr-2" />
            Download CV
          </a>
        </motion.div>
      </div>
      
      <motion.a
        href="#about"
        className="absolute bottom-10 flex items-center justify-center w-10 h-10 rounded-full bg-background-accent text-accent-blue"
        animate={{ 
          y: [0, 10, 0],
        }}
        transition={{ 
          repeat: Infinity,
          duration: 1.5,
        }}
      >
        <ChevronDown size={24} />
      </motion.a>
    </section>
  );
};

export default Home;