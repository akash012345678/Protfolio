const PROJECTS_VERSION = '2026_resume_v2';
const VERSION_KEY = 'projects_seed_version';

const SEEDED_PROJECTS = [
  {
    _id: 'proj_1',
    title: 'IntelliResearch – AI-Powered Research Gap Discovery',
    description:
      'AI-powered platform that processes research papers, extracts technical concepts, and discovers evidence-grounded research gaps. Features semantic search using Sentence-BERT and FAISS, a NetworkX knowledge graph analyzing relationships among algorithms, datasets, methodologies, and research tasks, plus research planning, experiment tracking, manuscript generation, and academic quality auditing.',
    technology: ['React 18', 'FastAPI', 'Sentence-BERT', 'FAISS', 'NetworkX', 'SQLAlchemy'],
    githubLink: 'https://github.com/akash012345678/IntelliResearch.git',
    liveLink: '',
    image: '/projects/intelliresearch.svg'
  },
  {
    _id: 'proj_2',
    title: 'Student Drowsiness Detection System',
    description:
      'Real-time drowsiness detection system built with Python and computer vision for continuous monitoring. Implements MediaPipe Face Mesh and Eye Aspect Ratio (EAR) analysis to detect prolonged eye closure and generate real-time drowsiness alerts.',
    technology: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
    githubLink: 'https://github.com/akash012345678/Student-Drowniess-Detection.git',
    liveLink: '',
    image: '/projects/drowsiness-detection.svg'
  },
  {
    _id: 'proj_3',
    title: 'Smart Healthcare Portal',
    description:
      'Full-stack healthcare platform for appointment scheduling and patient record management with responsive React.js dashboards. Built with secure REST APIs and JWT-based authentication to strengthen access control and data integrity.',
    technology: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    githubLink: 'https://github.com/akash012345678/Smart-HealthCare-Portal',
    liveLink: '',
    image: '/projects/smart-healthcare.svg'
  },
  {
    _id: 'proj_4',
    title: 'TrafficVision AI – AI-Powered Traffic Prediction & Congestion Management',
    description:
      'AI-powered traffic intelligence platform combining YOLOv8 and OpenCV vehicle detection with real-time telemetry processing, 15-minute traffic and congestion forecasting, travel-time estimation, and Dijkstra-based route optimization. Features three role-based dashboards (Admin, Operator, Public) with heatmaps, analytics, reports, AI recommendations, and alerts.',
    technology: ['YOLOv8', 'OpenCV', 'Scikit-learn', 'FastAPI', 'React.js', 'Supabase PostgreSQL'],
    githubLink: 'https://github.com/akash012345678/Traffic-Vision-AI.git',
    liveLink: '',
    image: '/projects/trafficvision-ai.svg'
  }
];

const getStoredProjects = () => {
  const storedVersion = localStorage.getItem(VERSION_KEY);
  const stored = localStorage.getItem('projects');
  if (!stored) {
    localStorage.setItem('projects', JSON.stringify(SEEDED_PROJECTS));
    localStorage.setItem(VERSION_KEY, PROJECTS_VERSION);
    return SEEDED_PROJECTS;
  }
  try {
    const parsed = JSON.parse(stored);
    if (storedVersion !== PROJECTS_VERSION && Array.isArray(parsed)) {
      const seedImageMap = Object.fromEntries(SEEDED_PROJECTS.map((p) => [p._id, p.image]));
      const migrated = parsed.map((p) =>
        seedImageMap[p._id] ? { ...p, image: seedImageMap[p._id] } : p
      );
      localStorage.setItem('projects', JSON.stringify(migrated));
      localStorage.setItem(VERSION_KEY, PROJECTS_VERSION);
      return migrated;
    }
    return parsed;
  } catch {
    localStorage.setItem('projects', JSON.stringify(SEEDED_PROJECTS));
    localStorage.setItem(VERSION_KEY, PROJECTS_VERSION);
    return SEEDED_PROJECTS;
  }
};

const saveProjects = (projects) => {
  localStorage.setItem('projects', JSON.stringify(projects));
};

export const getProjects = async () => {
  // Simulate API retrieval delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return getStoredProjects();
};

export const getProject = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const projects = getStoredProjects();
  const project = projects.find(p => p._id === id);
  if (!project) throw new Error('Project not found');
  return project;
};

export const createProject = async (projectData) => {
  await new Promise(resolve => setTimeout(resolve, 600));
  const projects = getStoredProjects();
  const newProject = {
    ...projectData,
    _id: 'proj_' + Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString()
  };
  projects.unshift(newProject);
  saveProjects(projects);
  return newProject;
};

export const updateProject = async (id, projectData) => {
  await new Promise(resolve => setTimeout(resolve, 600));
  const projects = getStoredProjects();
  let updatedProject = null;
  const updatedProjects = projects.map(p => {
    if (p._id === id) {
      updatedProject = { ...p, ...projectData };
      return updatedProject;
    }
    return p;
  });
  if (!updatedProject) throw new Error('Project not found');
  saveProjects(updatedProjects);
  return updatedProject;
};

export const deleteProject = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const projects = getStoredProjects();
  const filtered = projects.filter(p => p._id !== id);
  saveProjects(filtered);
  return { message: 'Project removed successfully' };
};
