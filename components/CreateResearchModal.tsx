import React, { useState, useEffect } from 'react';
import { ResearchOpportunity } from '../types';
import Button from './ui/Button';
import Modal from './ui/Modal';

interface CreateResearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  opportunity: ResearchOpportunity | null;
  onSave: (oppData: Partial<ResearchOpportunity>) => void;
}

const inputStyle = "mt-1 block w-full rounded-md border border-gray-300 bg-white shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:text-sm px-3 py-2 text-gray-900";

const CreateResearchModal: React.FC<CreateResearchModalProps> = ({ isOpen, onClose, opportunity, onSave }) => {
  const [formData, setFormData] = useState<Partial<ResearchOpportunity>>({});
  const [requirementsStr, setRequirementsStr] = useState('');

  const resetForm = () => {
    setFormData({
        title: '',
        fieldOfStudy: '',
        description: '',
        requirements: [],
        applicationDeadline: new Date().toISOString().split('T')[0],
    });
    setRequirementsStr('');
  };

  useEffect(() => {
    if (isOpen) {
        if (opportunity) {
            setFormData({
                ...opportunity,
                applicationDeadline: opportunity.applicationDeadline ? new Date(opportunity.applicationDeadline).toISOString().split('T')[0] : '',
            });
            setRequirementsStr((opportunity.requirements || []).join(', '));
        } else {
            resetForm();
        }
    }
  }, [opportunity, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalData = {
        ...formData,
        requirements: requirementsStr.split(',').map(r => r.trim()).filter(Boolean),
    };
    onSave(finalData);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={opportunity ? 'Edit Research Opportunity' : 'Post a New Research Opportunity'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Project Title</label>
            <input type="text" name="title" id="title" value={formData.title || ''} onChange={handleChange} className={inputStyle} required/>
        </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label htmlFor="fieldOfStudy" className="block text-sm font-medium text-gray-700">Field of Study</label>
                <input type="text" name="fieldOfStudy" id="fieldOfStudy" value={formData.fieldOfStudy || ''} onChange={handleChange} className={inputStyle} placeholder="e.g., Computer Science" required/>
            </div>
            <div>
                <label htmlFor="applicationDeadline" className="block text-sm font-medium text-gray-700">Application Deadline</label>
                <input type="date" name="applicationDeadline" id="applicationDeadline" value={formData.applicationDeadline || ''} onChange={handleChange} className={inputStyle} required/>
            </div>
        </div>
        <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea name="description" id="description" value={formData.description || ''} onChange={handleChange} rows={4} className={inputStyle} required></textarea>
        </div>
        <div>
            <label htmlFor="requirements" className="block text-sm font-medium text-gray-700">Requirements (comma-separated)</label>
            <input type="text" name="requirements" id="requirements" value={requirementsStr} onChange={(e) => setRequirementsStr(e.target.value)} className={inputStyle} placeholder="e.g., Python, Data Analysis, Junior/Senior standing" />
        </div>
        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save Opportunity</Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateResearchModal;