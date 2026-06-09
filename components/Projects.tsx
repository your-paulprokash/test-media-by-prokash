import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionTitle from './SectionTitle';
import { SITE_CONFIG } from '../siteConfig';
import VideoModal from './VideoModal';
import { Project } from '../types';
import ProjectCard from './ProjectCard';
import Button from './Button';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const navigate = useNavigate();
  
  const projects = SITE_CONFIG.featuredProjects;
  // Duplicate for infinite scroll
  const doubledProjects = [...projects, ...projects];

  return (
    <section id="projects" className="py-32 bg-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10">
        <SectionTitle 
          title="Featured Work" 
          subtitle="Results That Speak Volumes" 
        />
      </div>

      {/* Infinite Marquee Container */}
      <div className="relative w-full mb-16">
         {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

        <div className="flex animate-scroll hover:[animation-play-state:paused] w-max gap-8 px-4">
          {doubledProjects.map((project, index) => (
            <ProjectCard 
              key={`${project.id}-${index}`}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>
      
      <div className="flex justify-center relative z-20">
        <Button onClick={() => navigate('/work')} variant="outline" size="lg" className="border-white/20 hover:bg-white/10">
          See All Projects
        </Button>
      </div>

      <VideoModal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        videoUrl={selectedProject?.videoUrl}
        orientation={selectedProject?.orientation}
      />
    </section>
  );
};

export default Projects;