import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import { Project } from '../types';
import { getYouTubeThumbnail, getVideoStats } from '../utils';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  className?: string; // Allow overriding base classes if needed
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick, className }) => {
  const [stats, setStats] = useState<string | null>(null);
  const thumbnailUrl = getYouTubeThumbnail(project.videoUrl);
  
  const isVertical = project.orientation === 'vertical';
  
  // If className is provided, use it. Otherwise default to the carousel sizing.
  const defaultClasses = `group cursor-pointer flex-shrink-0 relative rounded-2xl overflow-hidden border border-white/10`;
  const sizingClasses = className ? className : (isVertical ? 'w-[200px] md:w-[280px] h-[350px] md:h-[500px]' : 'w-[350px] md:w-[500px] h-[350px] md:h-[500px]');

  useEffect(() => {
    let isMounted = true;
    
    const fetchStats = async () => {
      const fetchedStats = await getVideoStats(project.videoUrl);
      if (isMounted && fetchedStats) {
        setStats(fetchedStats);
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, [project.videoUrl]);

  return (
    <div 
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick();
        }
      }}
      className={`${defaultClasses} ${sizingClasses}`}
    >
      {/* Image */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
      <img 
        src={thumbnailUrl} 
        alt={project.title} 
        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        loading="lazy"
      />
      
      {/* Play Button */}
      <div className="absolute inset-0 flex items-center justify-center z-30 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg shadow-white/5">
          <Play className="w-6 h-6 text-white fill-current ml-1" />
        </div>
      </div>

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-gradient-to-t from-black/90 to-transparent">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-semibold text-primary-400 uppercase tracking-wider bg-black/50 backdrop-blur px-2 py-1 rounded">
            {project.category}
          </span>
          {stats && (
            <span className="text-xs font-bold text-white bg-white/20 px-2 py-1 rounded backdrop-blur transition-all duration-500">
              {stats}
            </span>
          )}
        </div>
        <h3 className="text-lg md:text-xl font-display font-bold text-slate-200 group-hover:text-white transition-colors leading-tight">
          {project.title}
        </h3>
      </div>
    </div>
  );
};

export default ProjectCard;