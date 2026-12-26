import { useEffect } from 'react';
import { ProjectItem } from '../data/content';

interface ProjectModalProps {
  project: ProjectItem | null;
  closeLabel: string;
  ctaLabel: string;
  onClose: () => void;
  onRequestProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  closeLabel,
  ctaLabel,
  onClose,
  onRequestProject,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-category">{project.categoryLabel}</span>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={closeLabel}
          >
            {closeLabel}
          </button>
        </div>

        <h3 id="modal-project-title" className="modal-title">
          {project.title}
        </h3>
        <p className="modal-description">{project.modalDescription}</p>

        <span className="modal-scope-label">{project.modalScopeLabel}</span>
        <p className="modal-scope-text">{project.modalScopeText}</p>

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onRequestProject(project)}
          >
            <span>{ctaLabel}</span>
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
