import React from 'react';
import { Job } from '../types';
import Modal from './ui/Modal';
import Button from './ui/Button';

interface JobDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job | null;
}

const Icon = ({ name, ...props }: { name: string, [key:string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const formatTimeAgo = (isoDate: string) => {
    const date = new Date(isoDate);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    let interval = seconds / 31536000;
    if (interval > 1) return `${Math.floor(interval)}y ago`;
    interval = seconds / 2592000;
    if (interval > 1) return `${Math.floor(interval)}mo ago`;
    interval = seconds / 86400;
    if (interval > 1) return `${Math.floor(interval)}d ago`;
    interval = seconds / 3600;
    if (interval > 1) return `${Math.floor(interval)}h ago`;
    interval = seconds / 60;
    if (interval > 1) return `${Math.floor(interval)}m ago`;
    return `${Math.floor(seconds)}s ago`;
}

const JobDetailModal: React.FC<JobDetailModalProps> = ({ isOpen, onClose, job }) => {
  if (!job) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={job.title}>
        <div className="space-y-4">
            <div className="pb-4 border-b">
                <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                <p className="text-md text-gray-700">{job.company}</p>
                 <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600">
                    <span className="flex items-center"><Icon name="MapPin" className="h-4 w-4 mr-1.5" />{job.location}</span>
                    <span className="flex items-center"><Icon name="Briefcase" className="h-4 w-4 mr-1.5" />{job.type}</span>
                    <span className="flex items-center"><Icon name="Clock" className="h-4 w-4 mr-1.5" />Posted {formatTimeAgo(job.postedDate)} by {job.postedBy.name}</span>
                </div>
            </div>

            <div>
                <h4 className="font-semibold text-gray-800">Job Description</h4>
                <p className="mt-1 text-gray-700 whitespace-pre-wrap">{job.description}</p>
            </div>
            
            {job.requirements && job.requirements.length > 0 && (
                 <div>
                    <h4 className="font-semibold text-gray-800">Requirements</h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {job.requirements.map(req => (
                            <span key={req} className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full">{req}</span>
                        ))}
                    </div>
                </div>
            )}
            
            <div className="flex justify-end space-x-2 pt-4 border-t">
                <Button variant="secondary" onClick={onClose}>Close</Button>
                <Button onClick={() => alert('Application submitted! (This is a demo)')}>
                    <Icon name="Send" className="h-4 w-4 mr-2" />
                    Apply Now
                </Button>
            </div>
        </div>
    </Modal>
  );
};

export default JobDetailModal;
