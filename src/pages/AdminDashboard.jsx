import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { logout, getCurrentUser } from '../services/authService';
import { getProjects, createProject, updateProject, deleteProject } from '../services/projectService';
import { getMessages, deleteMessage } from '../services/messageService';
import { 
  LogOut, Plus, Trash2, Edit, MessageSquare, Briefcase, 
  Settings, LayoutDashboard, Globe, X, Save, 
  ArrowLeft, Terminal, Calendar, User, Mail, ShieldAlert, Award
} from 'lucide-react';

const Github = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  
  // Tabs: 'projects' | 'messages'
  const [activeTab, setActiveTab] = useState('projects');
  
  // Data States
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // 'create' | 'edit'
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // Form Fields for Project CRUD
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    technology: '', // stored as comma-separated string for editing
    githubLink: '',
    liveLink: '',
    image: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [operationLoading, setOperationLoading] = useState(false);

  // Verify Auth on entry
  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      navigate('/login');
    } else {
      setCurrentUser(user);
    }
  }, [navigate]);

  // Load Dashboard Data
  const loadData = async () => {
    setLoading(true);
    try {
      const projs = await getProjects();
      const msgs = await getMessages();
      setProjects(projs);
      setMessages(msgs);
    } catch (err) {
      console.error("Failed to query dashboard database feeds:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (getCurrentUser()) {
      loadData();
    }
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Messages CRUD
  const handleDeleteMessage = async (id) => {
    if (window.confirm("Are you sure you want to permanently delete this visitor message?")) {
      try {
        await deleteMessage(id);
        setMessages(messages.filter(m => m._id !== id));
      } catch (err) {
        alert("Failed to delete message: " + (err.response?.data?.message || err.message));
      }
    }
  };

  // Projects CRUD Modals
  const openCreateModal = () => {
    setModalMode('create');
    setProjectForm({
      title: '',
      description: '',
      technology: '',
      githubLink: '',
      liveLink: '',
      image: ''
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (proj) => {
    setModalMode('edit');
    setSelectedProjectId(proj._id);
    setProjectForm({
      title: proj.title,
      description: proj.description,
      technology: proj.technology.join(', '),
      githubLink: proj.githubLink || '',
      liveLink: proj.liveLink || '',
      image: proj.image || ''
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const validateProjectForm = () => {
    const errors = {};
    if (!projectForm.title.trim()) errors.title = 'Project title is required';
    if (!projectForm.description.trim()) errors.description = 'Description is required';
    if (!projectForm.technology.trim()) errors.technology = 'Technologies are required (comma separated)';
    return errors;
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    const errors = validateProjectForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setOperationLoading(true);

    // Format technologies from comma separated string to array
    const techArray = projectForm.technology
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const payload = {
      ...projectForm,
      technology: techArray
    };

    try {
      if (modalMode === 'create') {
        const newProj = await createProject(payload);
        setProjects([newProj, ...projects]);
      } else {
        const updatedProj = await updateProject(selectedProjectId, payload);
        setProjects(projects.map(p => p._id === selectedProjectId ? updatedProj : p));
      }
      setIsModalOpen(false);
    } catch (err) {
      alert("Failed to save project data: " + (err.response?.data?.message || err.message));
    } finally {
      setOperationLoading(false);
    }
  };

  const handleDeleteProject = async (id) => {
    if (window.confirm("Are you sure you want to permanently delete this project card from database?")) {
      try {
        await deleteProject(id);
        setProjects(projects.filter(p => p._id !== id));
      } catch (err) {
        alert("Failed to delete project: " + (err.response?.data?.message || err.message));
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] transition-colors duration-300">
      
      {/* Header Panel */}
      <header className="glassmorphism sticky top-0 z-40 border-b border-[#66501F]/50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="p-2 rounded-lg bg-[#151515] border border-[#66501F]/60 text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-[#D4AF37]" />
              <span className="font-serif font-black text-lg tracking-wider bg-gradient-to-r from-[#FFF4D0] via-[#D4AF37] to-[#AA7C11] bg-clip-text text-transparent">
                AKASH K CONSOLE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-[10px] text-[#8C6E1B] font-mono font-bold uppercase tracking-wider">LOGGED IN AS</p>
              <p className="text-xs font-semibold text-[#F2D58A] font-mono">{currentUser?.username || 'admin'}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#151515] text-[#B5B0A5] hover:text-[#FFD76A] border border-[#66501F]/60 hover:border-[#D4AF37] transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Panel Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Statistics Widgets */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          {/* Card 1: Total projects */}
          <div className="glassmorphism-card p-6 rounded-2xl flex items-center gap-5 border border-[#66501F]/60">
            <div className="w-12 h-12 rounded-xl bg-[#101010] border border-[#66501F] flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div className="text-left">
              <span className="text-[10px] font-mono font-bold text-[#8C6E1B] block uppercase tracking-wider">Total Projects</span>
              <span className="text-3xl font-serif font-black text-[#F5F5F5]">{loading ? '...' : projects.length}</span>
            </div>
          </div>

          {/* Card 2: Total messages */}
          <div className="glassmorphism-card p-6 rounded-2xl flex items-center gap-5 border border-[#66501F]/60">
            <div className="w-12 h-12 rounded-xl bg-[#101010] border border-[#66501F] flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div className="text-left">
              <span className="text-[10px] font-mono font-bold text-[#8C6E1B] block uppercase tracking-wider">Visitor Inquiries</span>
              <span className="text-3xl font-serif font-black text-[#F5F5F5]">{loading ? '...' : messages.length}</span>
            </div>
          </div>

          {/* Card 3: Status check */}
          <div className="glassmorphism-card p-6 rounded-2xl flex items-center gap-5 border border-[#66501F]/60">
            <div className="w-12 h-12 rounded-xl bg-[#101010] border border-[#66501F] flex items-center justify-center">
              <Award className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div className="text-left">
              <span className="text-[10px] font-mono font-bold text-[#8C6E1B] block uppercase tracking-wider">Database Status</span>
              <span className="text-sm font-serif font-bold text-[#FFD76A]">Atlas Active Synchronized</span>
            </div>
          </div>
        </section>

        {/* Tab Selection */}
        <section className="flex items-center gap-3 border-b border-[#66501F]/40 pb-3">
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              activeTab === 'projects'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#F2D58A] text-[#050505] shadow-[0_2px_15px_rgba(212,175,55,0.35)]'
                : 'bg-[#151515] border border-[#66501F]/60 text-[#B5B0A5] hover:text-[#D4AF37]'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Projects ({projects.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              activeTab === 'messages'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#F2D58A] text-[#050505] shadow-[0_2px_15px_rgba(212,175,55,0.35)]'
                : 'bg-[#151515] border border-[#66501F]/60 text-[#B5B0A5] hover:text-[#D4AF37]'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Visitor Messages ({messages.length})</span>
          </button>
        </section>

        {/* Dynamic Panels */}
        <section>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-10 h-10 border-2 border-[#66501F] border-t-[#D4AF37] rounded-full animate-spin mb-4" />
              <span className="text-xs text-[#B5B0A5] font-mono uppercase tracking-wider">Pulling data records...</span>
            </div>
          ) : (
            <div>
              {/* PROJECTS TAB */}
              {activeTab === 'projects' && (
                <div className="space-y-6 text-left animate-fade-in">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-[#F5F5F5]">Active Projects Database</h3>
                      <p className="text-xs text-[#B5B0A5] font-sans">Add, update, or remove dynamic showcase projects.</p>
                    </div>
                    <button
                      onClick={openCreateModal}
                      className="btn-gold-primary flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold shadow-md cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#050505]" />
                      <span>Add New Project</span>
                    </button>
                  </div>

                  {projects.length === 0 ? (
                    <div className="p-10 text-center glassmorphism rounded-2xl border border-dashed border-[#66501F]">
                      <p className="text-sm text-[#B5B0A5]">No active projects found. Seed your database or add your first project.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {projects.map((proj) => (
                        <div
                          key={proj._id}
                          className="glassmorphism p-6 rounded-2xl border border-[#66501F]/60 flex flex-col justify-between"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <h4 className="font-serif font-bold text-lg text-[#F5F5F5] truncate max-w-[70%]">
                                {proj.title}
                              </h4>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => openEditModal(proj)}
                                  className="p-2 rounded-lg bg-[#151515] border border-[#66501F]/60 text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#FFD76A] transition-colors"
                                  title="Edit Project"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteProject(proj._id)}
                                  className="p-2 rounded-lg bg-[#151515] border border-red-900/60 text-red-400 hover:border-red-600 transition-colors"
                                  title="Delete Project"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            <p className="text-xs text-[#B5B0A5] line-clamp-3 leading-relaxed font-sans">
                              {proj.description}
                            </p>

                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {proj.technology.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-0.5 rounded bg-[#101010] border border-[#66501F]/60 text-[10px] font-mono text-[#F2D58A]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="border-t border-[#66501F]/30 mt-5 pt-3.5 flex items-center justify-between text-xs font-semibold text-[#8C6E1B] font-mono">
                            <span className="flex items-center gap-1.5">
                              <Github className="w-3.5 h-3.5 text-[#D4AF37]" />
                              {proj.githubLink ? 'Code Connected' : 'Private Repo'}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
                              {proj.liveLink ? 'Live Deployment' : 'Local Build'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* MESSAGES TAB */}
              {activeTab === 'messages' && (
                <div className="space-y-6 text-left animate-fade-in">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-[#F5F5F5]">Visitor Messages Inbox</h3>
                    <p className="text-xs text-[#B5B0A5] font-sans">Submissions received through the contact console.</p>
                  </div>

                  {messages.length === 0 ? (
                    <div className="p-10 text-center glassmorphism rounded-2xl border border-dashed border-[#66501F]">
                      <p className="text-sm text-[#B5B0A5]">Your inbox is currently empty.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {messages.map((msg) => (
                        <div
                          key={msg._id}
                          className="glassmorphism p-6 rounded-2xl border border-[#66501F]/60 relative flex flex-col space-y-3"
                        >
                          {/* Delete */}
                          <button
                            onClick={() => handleDeleteMessage(msg._id)}
                            className="absolute top-4 right-4 p-2 rounded-lg bg-[#151515] border border-red-900/60 text-red-400 hover:border-red-600 transition-colors cursor-pointer"
                            title="Delete Message"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          {/* Sender Detail */}
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs font-bold border-b border-[#66501F]/30 pb-3 max-w-[90%] font-mono">
                            <span className="flex items-center gap-1.5 text-[#F5F5F5]">
                              <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                              {msg.name}
                            </span>
                            <span className="flex items-center gap-1.5 text-[#F2D58A]">
                              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                              {msg.email}
                            </span>
                            <span className="flex items-center gap-1.5 text-[#8C6E1B] font-medium">
                              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                              {new Date(msg.createdAt || msg.updatedAt).toLocaleString()}
                            </span>
                          </div>

                          {/* Subject & content */}
                          <div className="space-y-2">
                            <h4 className="font-serif font-bold text-base text-[#FFD76A]">
                              Subject: {msg.subject}
                            </h4>
                            <p className="text-xs text-[#B5B0A5] leading-relaxed font-sans bg-[#0d0d0d] p-4 rounded-xl border border-[#66501F]/40">
                              {msg.message}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Dynamic Modal to Create/Edit Projects */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="glassmorphism w-full max-w-lg rounded-2xl shadow-2xl border border-[#66501F] overflow-hidden animate-zoom-in bg-[#101010]">
            <div className="flex items-center justify-between p-5 border-b border-[#66501F]/50 bg-[#151515]">
              <h3 className="font-serif font-bold text-lg text-[#F5F5F5]">
                {modalMode === 'create' ? 'Add New Project' : 'Edit Project Details'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md text-[#B5B0A5] hover:text-[#D4AF37] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProjectSubmit} className="p-6 space-y-4 text-left">
              {/* Title */}
              <div className="space-y-1">
                <label className="text-[11px] font-mono font-bold text-[#B5B0A5] uppercase">Project Title</label>
                <input
                  type="text"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs bg-[#0d0d0d] text-[#F5F5F5] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all ${
                    formErrors.title ? 'border-red-500' : 'border-[#66501F]/60'
                  }`}
                  placeholder="e.g. Smart Healthcare Portal"
                />
                {formErrors.title && <span className="text-[10px] text-red-400 font-medium">{formErrors.title}</span>}
              </div>

              {/* Technologies */}
              <div className="space-y-1">
                <label className="text-[11px] font-mono font-bold text-[#B5B0A5] uppercase">Technologies (Comma separated)</label>
                <input
                  type="text"
                  value={projectForm.technology}
                  onChange={(e) => setProjectForm({ ...projectForm, technology: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs bg-[#0d0d0d] text-[#F5F5F5] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all ${
                    formErrors.technology ? 'border-red-500' : 'border-[#66501F]/60'
                  }`}
                  placeholder="React.js, Express.js, MongoDB, Node.js"
                />
                {formErrors.technology && <span className="text-[10px] text-red-400 font-medium">{formErrors.technology}</span>}
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-[11px] font-mono font-bold text-[#B5B0A5] uppercase">Project Description</label>
                <textarea
                  rows="3"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs bg-[#0d0d0d] text-[#F5F5F5] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all ${
                    formErrors.description ? 'border-red-500' : 'border-[#66501F]/60'
                  }`}
                  placeholder="Enter detailed description..."
                />
                {formErrors.description && <span className="text-[10px] text-red-400 font-medium">{formErrors.description}</span>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* GitHub link */}
                <div className="space-y-1">
                  <label className="text-[11px] font-mono font-bold text-[#B5B0A5] uppercase">GitHub Link</label>
                  <input
                    type="url"
                    value={projectForm.githubLink}
                    onChange={(e) => setProjectForm({ ...projectForm, githubLink: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#66501F]/60 text-xs bg-[#0d0d0d] text-[#F5F5F5] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all"
                    placeholder="https://github.com/..."
                  />
                </div>

                {/* Live Demo link */}
                <div className="space-y-1">
                  <label className="text-[11px] font-mono font-bold text-[#B5B0A5] uppercase">Live Demo Link</label>
                  <input
                    type="url"
                    value={projectForm.liveLink}
                    onChange={(e) => setProjectForm({ ...projectForm, liveLink: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#66501F]/60 text-xs bg-[#0d0d0d] text-[#F5F5F5] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all"
                    placeholder="https://example.com"
                  />
                </div>
              </div>

              {/* Image URL */}
              <div className="space-y-1">
                <label className="text-[11px] font-mono font-bold text-[#B5B0A5] uppercase">Project Card Image (URL)</label>
                <input
                  type="text"
                  value={projectForm.image}
                  onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#66501F]/60 text-xs bg-[#0d0d0d] text-[#F5F5F5] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>

              {/* Actions */}
              <div className="border-t border-[#66501F]/40 pt-4 mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-[#66501F]/60 hover:bg-[#151515] text-xs font-semibold text-[#B5B0A5] transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={operationLoading}
                  className="btn-gold-primary flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold shadow-md transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 text-[#050505]" />
                  <span>{operationLoading ? 'Saving...' : 'Save Database'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
