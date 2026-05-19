import React from 'react';
import './Projects.css';
import { FolderGit2, ExternalLink, Code2 } from 'lucide-react';

const projectsData = [
  {
    title: 'Algo Trading Bot',
    description: 'A frontend-based stock trading simulation where a bot automatically performs buy, sell, or hold actions based on price fluctuations using JavaScript logic.',
    tags: ['HTML', 'CSS', 'Javascript'],
  },
  {
    title: 'Job Portal',
    description: 'A platform connecting employers and job seekers with advanced filtering.',
    tags: ['Django', 'MySQL', 'Frontend'],
  },
  {
    title: 'Smart Labour Hiring Platform',
    description: 'A digital platform that connects workers and employers for quick, easy, and efficient labour hiring services.',
    tags: ['Frontend', 'MongoDb', 'Backend'],
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div className="project-card glass-panel" key={index}>
              <div className="project-header">
                <FolderGit2 className="project-icon" />
                <div className="project-links">
                  <a href="#" aria-label="GitHub Link"><Code2 size={20} /></a>
                  <a href="#" aria-label="External Link"><ExternalLink size={20} /></a>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
