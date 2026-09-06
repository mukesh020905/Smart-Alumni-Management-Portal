import React from 'react';
import { ResearchOpportunity } from '../types';
import Modal from './ui/Modal';
import Button from './ui/Button';

interface ResearchDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  opportunity: ResearchOpportunity | null;
}

const Icon = ({ name, ...props }: { name: string, [key:string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const ResearchDetailModal: React.FC<ResearchDetailModalProps> = ({ isOpen, onClose, opportunity }) => {
  if (!opportunity) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Research Opportunity Details">
        <div className="space-y-4">
            <div className="pb-4 border-b">
                <h3 className="text-xl font-bold text-gray-900">{opportunity.title}</h3>
                <p className="text-md text-gray-700">Field: {opportunity.fieldOfStudy}</p>
                 <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600">
                    <span className="flex items-center"><Icon name="User" className="h-4 w-4 mr-1.5" />Supervisor: {opportunity.facultySupervisor.name}</span>
                    <span className="flex items-center"><Icon name="Calendar" className="h-4 w-4 mr-1.5" />Apply by: {new Date(opportunity.applicationDeadline).toLocaleDateString()}</span>
                </div>
            </div>

            <div>
                <h4 className="font-semibold text-gray-800">Project Description</h4>
                <p className="mt-1 text-gray-700 whitespace-pre-wrap">{opportunity.description}</p>
            </div>
            
            {opportunity.requirements && opportunity.requirements.length > 0 && (
                 <div>
                    <h4 className="font-semibold text-gray-800">Requirements</h4>
                    <ul className="mt-1 list-disc list-inside text-gray-700 space-y-1">
                        {opportunity.requirements.map(req => (
                            <li key={req}>{req}</li>
                        ))}
                    </ul>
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

export default ResearchDetailModal;