export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  demoUrl: string;
  githubUrl: string;
  technologies: string[];
  category: 'frontend' | 'ml' | 'ai';
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Customer Segmentation using K-Means',
    description: 'Advanced machine learning solution that segments customers into distinct groups based on behavior patterns and purchasing habits using K-Means clustering algorithm.',
    image: 'https://images.pexels.com/photos/7567434/pexels-photo-7567434.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    demoUrl: 'https://example.com',
    githubUrl: 'https://colab.research.google.com/drive/1kn460MZZ9yXr2MEznkNSlSIs1y-DzITW',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    category: 'ml',
  },
  {
    id: 2,
    title: 'Named Entity Recognition',
    description: 'Deep learning-based NER system that identifies and classifies named entities (person names, organizations, locations) in text using state-of-the-art transformer models.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    demoUrl: 'https://example.com',
    githubUrl: 'https://colab.research.google.com/drive/1oDbZPm1uaFPNywd0CAkFxaifuEwoiDw5?usp=sharing',
    technologies: ['PyTorch', 'Transformers', 'CNN', 'spaCy','LSTM'],
    category: 'ai',
  },
  {
    id: 3,
    title: 'Restaurant Website Development',
    description: 'Modern, responsive restaurant website featuring online ordering, table reservations, and an interactive menu management system.',
    image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
    category: 'frontend',
  },
  {
    id: 4,
    title: 'Apple Quality Prediction',
    description: 'Machine learning model that predicts apple quality based on visual features, size, and other parameters using computer vision and classification algorithms.',
    image: 'https://images.pexels.com/photos/1510392/pexels-photo-1510392.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    demoUrl: 'https://example.com',
    githubUrl: 'https://colab.research.google.com/drive/158SwiVnMB7s_Pzb07twAGdqVKHZe3fai?usp=sharing',
    technologies: ['TensorFlow', 'KNN', 'NumPy', 'CNN'],
    category: 'ml',
  },
  {
    id: 5,
    title: 'Foggy Image Enhancement',
    description: 'AI-powered system that enhances visibility in foggy images and videos using deep learning-based image processing techniques.',
    image: 'https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    technologies: ['PyTorch', 'GANs', 'OpenCV', 'CUDA'],
    category: 'ai',
  },
  {
    id: 6,
    title: 'Real-time Chat-Bot Application',
    description: 'An Chat-Bot application, answering the question using Google gemini Key.',
    image: 'https://images.pexels.com/photos/2882566/pexels-photo-2882566.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/I-mgopal/Chat_application',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Gemini API'],
    category: 'frontend',
  }
];