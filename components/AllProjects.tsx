import React, { useState, useEffect } from 'react';
import SectionTitle from './SectionTitle';
import { SITE_CONFIG } from '../siteConfig';
import VideoModal from './VideoModal';
import { Project } from '../types';
import ProjectCard from './ProjectCard';

const AllProjects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects = SITE_CONFIG.allProjects;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Portfolio" 
          subtitle="All Projects" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {projects.map((project, index) => (
            <div key={`${project.id}-${index}`} className="flex justify-center">
              <ProjectCard 
                project={project}
                onClick={() => setSelectedProject(project)}
                // Override the fixed width/height from the carousel to be responsive in grid
                className="w-full aspect-[4/5] h-auto" 
              />
            </div>
          ))}
        </div>
      </div>

      <VideoModal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        videoUrl={selectedProject?.videoUrl}
        orientation={selectedProject?.orientation}
      />
    </div>
  );
};

export default AllProjects;